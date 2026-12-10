// Temporary regression test harness (deleted after run). Uses CDP over Node's built-in WebSocket.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:4173';
const PORT = 9333;
const profile = mkdtempSync(join(tmpdir(), 'cdp-prof-'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`, `--remote-allow-origins=*`, `--user-data-dir=${profile}`,
  'about:blank',
], { stdio: 'ignore' });

let ws;
let msgId = 0;
const pending = new Map();
let sessionId = null;
const logs = [];

function send(method, params = {}) {
  const id = ++msgId;
  const payload = { id, method, params };
  if (sessionId) payload.sessionId = sessionId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify(payload));
  });
}

async function connect() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      const info = await res.json();
      ws = new WebSocket(info.webSocketDebuggerUrl);
      await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
      ws.onmessage = (evt) => {
        const msg = JSON.parse(evt.data);
        if (msg.method === 'Log.entryAdded') logs.push(msg.params.entry);
        if (msg.method === 'Runtime.consoleAPICalled') logs.push({ source: 'console', level: msg.params.type, text: (msg.params.args || []).map((a) => a.value).join(' ') });
        if (msg.method === 'Runtime.exceptionThrown') logs.push({ source: 'exception', level: 'error', text: msg.params.exceptionDetails?.exception?.description || 'exception' });
        if (msg.id && pending.has(msg.id)) {
          const { resolve, reject } = pending.get(msg.id);
          pending.delete(msg.id);
          if (msg.error) reject(new Error(JSON.stringify(msg.error)));
          else resolve(msg.result);
        }
      };
      return;
    } catch { await sleep(300); }
  }
  throw new Error('Could not connect to Chrome DevTools');
}

async function evalJs(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('Page eval error: ' + JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails));
  return r.result.value;
}

async function goto(path) {
  await send('Page.navigate', { url: BASE + path });
  await sleep(900);
}

const results = [];
function record(name, pass, detail) {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}  :: ${detail}`);
}

// Click a real anchor that exists on the page.
async function clickLink(selector) {
  const ok = await evalJs(`(() => { const a = document.querySelector(${JSON.stringify(selector)}); if(!a) return false; a.click(); return true; })()`);
  await sleep(500);
  return ok;
}

// Simulate a client-side route change the way the app's own history handling does.
async function routeChange(path) {
  await evalJs(`(() => { history.pushState({}, '', ${JSON.stringify(path)}); window.dispatchEvent(new PopStateEvent('popstate')); })()`);
  await sleep(500);
}

const snapshot = () => evalJs(`(() => ({
  path: location.pathname,
  hash: location.hash,
  h1: (document.querySelector('#main-content h1')||{}).textContent || '',
  dataReveal: document.querySelectorAll('[data-reveal]').length,
  visible: document.querySelectorAll('[data-reveal].is-visible').length,
  title: document.title
}))()`);

async function main() {
  await connect();
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const attached = await send('Target.attachToTarget', { targetId, flatten: true });
  sessionId = attached.sessionId;
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');

  const expected = {
    '/': { h1: 'Washing machine stopped working', title: 'Washing Machine Repair in Chennai' },
    '/about': { h1: 'About Us', title: 'About Us |' },
    '/contact': { h1: 'Contact Us', title: 'Contact Us |' },
    '/privacy-policy': { h1: 'Privacy Policy', title: 'Privacy Policy |' },
    '/terms': { h1: 'Terms & Conditions', title: 'Terms & Conditions |' },
    '/refund-policy': { h1: 'Cancellation & Refund Policy', title: 'Cancellation & Refund Policy |' },
    '/warranty-policy': { h1: 'Service & Spare-Parts Warranty Policy', title: 'Service & Spare-Parts Warranty Policy |' },
  };
  const seenTitles = new Set();
  const seenDesc = new Set();
  for (const [route, exp] of Object.entries(expected)) {
    await goto(route);
    const dom = await evalJs(`(() => ({
      title: document.title,
      h1: (document.querySelector('#main-content h1')||{}).textContent || '',
      desc: (document.querySelector('meta[name="description"]')||{}).content || '',
      canonical: (document.querySelector('link[rel="canonical"]')||{}).href || '',
      ogTitle: (document.querySelector('meta[property="og:title"]')||{}).content || '',
      ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || ''
    }))()`);
    const wantUrl = 'https://www.chennai-service.in' + (route === '/' ? '/' : route);
    record(`R1 route ${route} heading`, dom.h1.includes(exp.h1), `h1="${dom.h1.trim().slice(0, 55)}"`);
    record(`R2 route ${route} title`, dom.title.includes(exp.title), `title="${dom.title}"`);
    record(`R3 route ${route} canonical`, dom.canonical === wantUrl, `canonical="${dom.canonical}"`);
    record(`R4 route ${route} description present`, dom.desc.length > 30, `len=${dom.desc.length}`);
    record(`R5 route ${route} og tags match title/desc`, dom.ogTitle === dom.title && dom.ogDesc === dom.desc && dom.ogTitle.length > 0, `ogTitle="${dom.ogTitle}"`);
    seenTitles.add(dom.title); seenDesc.add(dom.desc);
  }
  record('R6 all route titles unique', seenTitles.size === 7, `unique=${seenTitles.size}`);
  record('R7 all route descriptions unique', seenDesc.size === 7, `unique=${seenDesc.size}`);

  // Unknown route (direct URL)
  await goto('/this-route-does-not-exist');
  const nf = await evalJs(`(() => ({ title: document.title, h1: (document.querySelector('#main-content h1')||{}).textContent || '', hasHero: !!document.querySelector('.hero') }))()`);
  record('R8 unknown route shows Not Found, not homepage', nf.h1.includes('Page not found') && !nf.hasHero, `h1="${nf.h1.trim()}" hasHero=${nf.hasHero}`);
  record('R9 unknown route title', nf.title.includes('Page Not Found'), `title="${nf.title}"`);

  // Unknown route via client-side route change
  await goto('/');
  await routeChange('/definitely-not-a-real-page');
  let s = await snapshot();
  record('R10 unknown client-side route shows Not Found', s.h1.includes('Page not found') && !s.visible, `path=${s.path} h1="${s.h1.trim()}"`);

  // ---------- Navigation flows ----------
  await goto('/');
  await clickLink('.footer-legal-links a[href="/privacy-policy"]');
  s = await snapshot();
  record('N1 Home -> Privacy (footer link)', s.path === '/privacy-policy' && s.h1.includes('Privacy Policy'), `path=${s.path} h1="${s.h1.trim()}"`);
  await clickLink('a[href="#top"]');
  s = await snapshot();
  record('N2 Privacy -> Home (header logo/hash link)', s.path === '/' && s.h1.toLowerCase().includes('washing machine'), `path=${s.path} h1="${s.h1.trim().slice(0,45)}"`);
  record('N3 Home sections carry is-visible after returning from Privacy', s.visible > 0, `visible=${s.visible}/${s.dataReveal}`);

  await goto('/');
  await clickLink('.footer-legal-links a[href="/terms"]');
  s = await snapshot();
  record('N4 Home -> Terms (footer link)', s.path === '/terms' && s.h1.includes('Terms'), `path=${s.path} h1="${s.h1.trim()}"`);
  await clickLink('a[href="#top"]');
  s = await snapshot();
  record('N5 Terms -> Home + is-visible', s.path === '/' && s.visible > 0, `path=${s.path} visible=${s.visible}/${s.dataReveal}`);

  // Privacy -> Terms -> About
  await goto('/privacy-policy');
  await clickLink('.footer-legal-links a[href="/terms"]');
  s = await snapshot();
  record('N6 Privacy -> Terms', s.path === '/terms' && s.h1.includes('Terms'), `path=${s.path} h1="${s.h1.trim()}"`);
  await routeChange('/about');
  s = await snapshot();
  record('N7 Terms -> About (client route change)', s.path === '/about' && s.h1.includes('About Us'), `path=${s.path} h1="${s.h1.trim()}"`);

  // Back / Forward
  await goto('/');
  await clickLink('.footer-legal-links a[href="/privacy-policy"]');
  s = await snapshot();
  record('N8 Home -> Privacy (link)', s.path === '/privacy-policy', `path=${s.path}`);
  await evalJs('history.back()');
  await sleep(600);
  s = await snapshot();
  record('N9 Back: Privacy -> Home restored', s.path === '/' && s.h1.toLowerCase().includes('washing machine') && s.visible > 0, `path=${s.path} visible=${s.visible}/${s.dataReveal}`);
  await evalJs('history.forward()');
  await sleep(600);
  s = await snapshot();
  record('N10 Forward: Home -> Privacy', s.path === '/privacy-policy' && s.h1.includes('Privacy'), `path=${s.path} h1="${s.h1.trim().slice(0,40)}"`);

  // Full reveal after scroll
  await goto('/');
  await evalJs('window.scrollTo(0, document.body.scrollHeight)');
  await sleep(900);
  s = await snapshot();
  record('N11 all [data-reveal] reveal after scroll to bottom', s.visible === s.dataReveal && s.dataReveal > 0, `visible=${s.visible}/${s.dataReveal}`);

  // About Us section
  await goto('/');
  const about = await evalJs(`(() => {
    const sec = document.getElementById('about');
    const h2 = document.getElementById('about-heading');
    const why = document.getElementById('why');
    return {
      hasSection: !!sec,
      heading: h2 ? h2.textContent.trim() : '',
      items: sec ? sec.querySelectorAll('.about-grid > article').length : 0,
      whyId: !!why,
      navAboutHref: (document.querySelector('.desktop-nav a[href="#about"]')||{}).getAttribute ? document.querySelector('.desktop-nav a[href="#about"]').getAttribute('href') : ''
    };
  })()`);
  record('A1 homepage About Us section present', about.hasSection && about.whyId, `hasSection=${about.hasSection} whyId=${about.whyId}`);
  record('A2 About heading + items', about.heading.length > 0 && about.items === 4, `heading="${about.heading}" items=${about.items}`);
  record('A3 nav About links to About section', about.navAboutHref === '#about', `href=${about.navAboutHref}`);

  // Header brand single line + centred across widths
  const widths = [1440, 1280, 1100, 1024, 900, 800, 640, 480, 375, 320];
  const headerResults = [];
  for (const w of widths) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
    await goto('/');
    const h = await evalJs(`(() => {
      const name = document.querySelector('.brand-name');
      const lockup = document.querySelector('.brand-lockup');
      const inner = document.querySelector('.header-inner');
      const nav = document.querySelector('.desktop-nav');
      const actions = document.querySelector('.header-actions');
      const nr = name.getBoundingClientRect();
      const lr = lockup.getBoundingClientRect();
      const ir = inner.getBoundingClientRect();
      const nvr = nav ? nav.getBoundingClientRect() : null;
      const ar = actions ? actions.getBoundingClientRect() : null;
      const cs = getComputedStyle(name);
      const navRow = nvr ? Math.round(nvr.top) : 0;
      const lockupRow = Math.round(lr.top);
      const collide = (nvr && navRow === lockupRow && nvr.right > lr.left + 1) || (ar && Math.round(ar.top) === lockupRow && ar.left < lr.right - 1);
      return {
        whiteSpace: cs.whiteSpace,
        lines: Math.round(nr.height / (parseFloat(cs.fontSize) * 1.25)),
        leftGap: lr.left - ir.left,
        offset: Math.abs((lr.left + lr.width / 2) - (ir.left + ir.width / 2)),
        overflow: lr.right > ir.right + 1 || lr.left < ir.left - 1,
        collide: !!collide
      };
    })()`);
    headerResults.push({ w, ...h });
  }
  await send('Emulation.clearDeviceMetricsOverride');
  const badLine = headerResults.filter((r) => r.whiteSpace !== 'nowrap' || r.lines > 1);
  record('A4 brand name single line at all widths', badLine.length === 0, badLine.map((r) => `${r.w}:lines=${r.lines}`).join(' ') || 'ok');
  record('A5 brand lockup left-aligned, not centred', headerResults.every((r) => r.leftGap <= 24 && r.offset > 20), headerResults.map((r) => `${r.w}:gap=${r.leftGap.toFixed(1)},off=${r.offset.toFixed(1)}`).join(' '));
  record('A6 no header overflow at any width', headerResults.every((r) => !r.overflow), headerResults.filter((r) => r.overflow).map((r) => r.w).join(',') || 'ok');
  record('A7 nav/actions never overlap lockup', headerResults.every((r) => !r.collide), headerResults.filter((r) => r.collide).map((r) => r.w).join(',') || 'ok');

  // Footer navigation
  await goto('/');
  const footer = await evalJs(`[...document.querySelectorAll('.footer-legal-links a')].map(a => a.getAttribute('href'))`);
  const wanted = ['/privacy-policy', '/terms'];
  record('F1 footer shows privacy + terms links only', wanted.every((w) => footer.includes(w)) && footer.length === 2, `links=${footer.join(', ')}`);
  for (const w of wanted) {
    await goto('/');
    await clickLink(`.footer-legal-links a[href="${w}"]`);
    const fs = await snapshot();
    record(`F2 footer link ${w} navigates`, fs.path === w && fs.h1.length > 0, `path=${fs.path} h1="${fs.h1.trim().slice(0,40)}"`);
  }

  // Console errors
  const errors = logs.filter((l) => l.level === 'error' || l.source === 'exception');
  record('C1 no console/CSP errors during tests', errors.length === 0, errors.length ? JSON.stringify(errors.slice(0, 5)) : 'none');

  console.log('\n=== SUMMARY ===');
  const failed = results.filter((r) => !r.pass);
  console.log(`total=${results.length} passed=${results.length - failed.length} failed=${failed.length}`);
  if (failed.length) { console.log('FAILED:'); failed.forEach((f) => console.log(' - ' + f.name + ' :: ' + f.detail)); }
  if (logs.length) { console.log('CONSOLE/LOG ENTRIES:'); logs.slice(0, 10).forEach((l) => console.log(` [${l.level}] ${l.text}`)); }

  try { await send('Target.closeTarget', { targetId }); } catch {}
  ws.close();
  chrome.kill();
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
  process.exit(failed.length ? 1 : 0);
}

main().catch((e) => { console.error('HARNESS ERROR:', e); try { chrome.kill(); } catch {} process.exit(2); });
