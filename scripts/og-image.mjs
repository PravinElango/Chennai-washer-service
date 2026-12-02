import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { business } from '../src/config/business.js';

const scriptPath = fileURLToPath(import.meta.url);
const cacheDirectory = join(dirname(scriptPath), '..', '.font-cache').replaceAll('\\', '/');
const fontDirectory = process.platform === 'win32'
  ? `${(process.env.WINDIR || 'C:/Windows').replaceAll('\\', '/')}/Fonts`
  : '/usr/share/fonts';
await mkdir(join(cacheDirectory, 'fontconfig'), { recursive: true });
const systemConfig = process.platform === 'win32' ? '' : '<include ignore_missing="yes">/etc/fonts/fonts.conf</include>';
const fontConfigFile = join(cacheDirectory, 'fonts.conf');
await writeFile(fontConfigFile, `<fontconfig><dir>${fontDirectory}</dir><cachedir>${cacheDirectory}/fontconfig</cachedir>${systemConfig}</fontconfig>`);
process.env.FONTCONFIG_FILE = fontConfigFile.replaceAll('\\', '/');
const { default: sharp } = await import('sharp');

const safeText = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const label = safeText(business.name);
const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#EAF6F5"/>
  <circle cx="1065" cy="92" r="185" fill="#D5EEEC"/>
  <circle cx="113" cy="600" r="170" fill="#D5EEEC"/>
  <rect x="89" y="90" width="1022" height="450" rx="34" fill="#FBFAF7"/>
  <rect x="145" y="151" width="287" height="328" rx="28" fill="#FBFAF7" stroke="#0F5C63" stroke-width="12"/>
  <path d="M145 220h287" stroke="#0F5C63" stroke-width="12"/>
  <circle cx="190" cy="186" r="12" fill="#C93F12"/><circle cx="226" cy="186" r="12" fill="#1A8A8F"/>
  <circle cx="288" cy="354" r="105" fill="#EAF6F5" stroke="#0F5C63" stroke-width="13"/>
  <circle cx="288" cy="354" r="78" fill="#C2E5E2" stroke="#1A8A8F" stroke-width="7"/>
  <path d="M247 375c10-39 56-66 88-46 22 14 17 44-2 60-22 19-59 12-86-14Z" fill="#FBFAF7"/>
  <path d="M506 278h520" stroke="#D9E4E3" stroke-width="3"/>
  <text x="505" y="239" fill="#0B2A30" font-family="Arial,sans-serif" font-size="48" font-weight="700">${label}</text>
  <text x="505" y="340" fill="#0F5C63" font-family="Arial,sans-serif" font-size="38" font-weight="700">Washing machine repair</text>
  <text x="505" y="407" fill="#4A6368" font-family="Arial,sans-serif" font-size="27">${safeText(business.serviceArea)} · ${safeText(business.availability)}</text>
  <rect x="505" y="447" width="370" height="4" rx="2" fill="#C93F12"/>
</svg>`;

await sharp(Buffer.from(svg)).png().resize(1200, 630).toFile(fileURLToPath(new URL('../public/og-image.png', import.meta.url)));
console.log('Generated 1200×630 Open Graph image.');
