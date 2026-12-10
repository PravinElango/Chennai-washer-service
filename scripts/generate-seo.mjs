import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { business } from '../src/config/business.js';

const replaceTokens = (value) => value
  .replaceAll('{name}', business.name)
  .replaceAll('{phone}', business.phoneDisplay)
  .replaceAll('{whatsapp}', business.whatsappDisplay)
  .replaceAll('{serviceArea}', business.serviceArea)
  .replaceAll('{availability}', business.callHours)
  .replaceAll('{availabilitySeo}', business.callHours.replace('×', 'x'))
  .replaceAll('{city}', business.address.city)
  .replaceAll('{machineTypesMeta}', `${business.machineTypes.en[0]}, ${business.machineTypes.en[1].toLowerCase()} and ${business.machineTypes.en[2].toLowerCase()}`);
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const title = replaceTokens(business.seo.title);
const description = replaceTokens(business.seo.description);
const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: business.name,
  telephone: business.phoneHref.replace('tel:', ''),
  url: `${business.siteUrl}/`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  areaServed: { '@type': 'City', name: business.address.city },
  openingHoursSpecification: business.callHours ? [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  }] : undefined,
};
const schemaJson = JSON.stringify(localBusiness);
const schemaHash = createHash('sha256').update(schemaJson).digest('base64');

const head = `<!-- SEO_HEAD_START -->
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${business.siteUrl}/" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${business.siteUrl}/" />
    <meta property="og:image" content="${business.siteUrl}/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${business.siteUrl}/og-image.png" />
    <script type="application/ld+json">${schemaJson.replaceAll('<', '\\u003c')}</script>
    <!-- SEO_HEAD_END -->`;

const indexPath = new URL('../index.html', import.meta.url);
const index = await readFile(indexPath, 'utf8');
if (!index.includes('<!-- SEO_HEAD_START -->') || !index.includes('<!-- SEO_HEAD_END -->')) {
  throw new Error('SEO markers are missing from index.html');
}
await writeFile(indexPath, index.replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, head));

await writeFile(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\nSitemap: ${business.siteUrl}/sitemap.xml\n`);
await writeFile(new URL('../public/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${business.siteUrl}/</loc></url>\n  <url><loc>${business.siteUrl}/about</loc></url>\n  <url><loc>${business.siteUrl}/contact</loc></url>\n  <url><loc>${business.siteUrl}/privacy-policy</loc></url>\n  <url><loc>${business.siteUrl}/terms</loc></url>\n  <url><loc>${business.siteUrl}/refund-policy</loc></url>\n  <url><loc>${business.siteUrl}/warranty-policy</loc></url>\n</urlset>\n`);
const trackingEnabled = Boolean(process.env.VITE_GADS_ID?.trim());
const scriptSources = ["'self'", `'sha256-${schemaHash}'`];
const imageSources = ["'self'", 'data:'];
const connectSources = ["'self'"];
if (trackingEnabled) {
  scriptSources.push('https://www.googletagmanager.com');
  imageSources.push('https://www.google-analytics.com', 'https://www.googletagmanager.com', 'https://googleads.g.doubleclick.net', 'https://www.google.com', 'https://www.google.co.in');
  connectSources.push('https://www.google-analytics.com', 'https://www.googletagmanager.com', 'https://www.googleadservices.com', 'https://googleads.g.doubleclick.net', 'https://pagead2.googlesyndication.com', 'https://www.google.com', 'https://www.google.co.in');
}
const policy = [
  "default-src 'self'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "object-src 'none'",
  `script-src ${scriptSources.join(' ')}`, "style-src 'self'", `img-src ${imageSources.join(' ')}`,
  "font-src 'self'", `connect-src ${connectSources.join(' ')}`, 'upgrade-insecure-requests',
].join('; ');
const headers = `/*\n  Content-Security-Policy: ${policy}\n`;
await writeFile(new URL('../public/_headers', import.meta.url), headers);
console.log('Generated page metadata, business schema, robots.txt and sitemap.xml from business.js.');
