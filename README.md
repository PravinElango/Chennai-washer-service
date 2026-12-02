# Chennai Service Centre

A bilingual, frontend-only landing page for washing machine repair and installation in Chennai. It is built with React 18 and Vite, uses original SVG artwork, and is configured for Netlify deployment.

## Run locally

Use Node 20.9+ or Node 22:

```sh
npm install
npm run dev
```

The development command prepares the title, sharing metadata, business schema and crawler files from `src/config/business.js`. To create a production build:

```sh
npm run build
npm run preview
```

The deployable site is written to `dist/`.

## Update the site

- **Business details, phone links, address, availability, machine types, service coverage and SEO facts:** `src/config/business.js`. The listed street address is currently the client-supplied address.
- **Brand chips and WhatsApp brand choices:** `src/config/brands.js`. The page lists the brands the client says are serviced. Names are plain text; manufacturer logos are not used.
- **Customer reviews:** none are shown. Add only authentic, consented reviews; do not invent customer quotes or a customer count.
- **English and Tamil copy:** `src/i18n/en.js` and `src/i18n/ta.js`. Keep the keys aligned. Language selection follows `?lang=ta` when supplied, then a browser preference when available, and otherwise English.
- **Visual styling:** `src/styles/`. The page uses self-hosted Sora, Inter and Noto Sans Tamil font files.

The privacy and terms text is a starting point and needs client/legal review. The Tamil wording also needs a Tamil speaker to proofread it.

## Google Ads tracking

No Google script loads when the Ads ID is empty. To enable call and WhatsApp conversions, add these build environment variables in Netlify:

```text
VITE_GADS_ID=AW-XXXXXXXXX
VITE_GADS_CALL_LABEL=call-conversion-label
VITE_GADS_WHATSAPP_LABEL=whatsapp-conversion-label
```

Use the labels from the matching Google Ads conversion actions. The build generates `public/_headers`; when `VITE_GADS_ID` is present, its Content Security Policy permits the Google tag hosts and requests used by the tag. Review that generated policy against the current tag implementation before launch. If a future tag needs more hosts, add only those required hosts to the policy generator in `scripts/generate-seo.mjs`. Rebuild and deploy after changing the variables. The WhatsApp request composer keeps service choices in page memory only: it does not ask for a name, phone number, or full address, and does not save entries on this website. Continuing opens WhatsApp with a message for the user to review. The privacy text explains that an enabled Google tag may use cookies.

## Deploy to Netlify

1. Import this repository into Netlify, or build with `npm run build` and publish the contents of `dist/`.
2. Set the build command to `npm run build` and the publish directory to `dist` (also defined in `netlify.toml`).
3. Add the site's custom domain in Netlify's domain settings. Follow the DNS records Netlify provides at the domain registrar, then wait for DNS and TLS setup to complete.
4. Confirm the canonical address, live page, call link, WhatsApp link, page metadata and schema on the deployed domain.

The site uses a canonical URL and sitemap from `business.siteUrl` in `src/config/business.js`. Change that value before deploying to a different domain.

## Content and policy review

The layout, illustrations and component copy were made for this page; no reference-site logos or images are included. The English and Tamil copy was written for this site; have a Tamil speaker proofread the Tamil wording before launch. No customer reviews or customer-count claims are shown because none were supplied.

Google Ads reviews the usefulness and originality of the destination, the accuracy of claims, destination accessibility, business identity and how third-party marks are used. This implementation provides service details and direct contact actions, states that the business is independent, and shows no fabricated reviews or customer counts. Verify all client-supplied service and business details before publishing. A source-code review cannot promise that every external similarity checker will return zero matches or that an ad will be approved; final review also depends on the live destination, the ad account, advertiser verification, the ad text and the business documents.

**Resolve the trademark and rates question before launch:** the page lists manufacturer names, but the ad copy was not supplied. Google Ads' trademark policy says that when an ad uses a mark and the landing page is primarily dedicated to facilitating corresponding services, the page must provide a clear way to purchase, show commercial information such as rates, and make clear whether the advertiser is a reseller or informational site. The brief says not to publish rates. Keep manufacturer marks out of ad copy until Google Ads support reviews this call-first setup; this implementation cannot establish whether the no-rate page meets that policy condition.

Policy references:

- [Google Ads Destination requirements](https://support.google.com/adspolicy/answer/6368661)
- [Google Ads Insufficient original content](https://support.google.com/adspolicy/answer/16427718)
- [Google Ads Misleading representation](https://support.google.com/adspolicy/answer/15936666)
- [Google Ads Trademarks](https://support.google.com/adspolicy/answer/6118)

## Pre-launch checklist

- [ ] Confirm the business name, address, phone, coverage and stated availability against business records and the Ads advertiser identity.
- [ ] Confirm the Udyam registration number and certificate address match this business before adding the number and setting `showUdyam: true`.
- [ ] Add a verified business email and set `showEmail: true` if the client wants it public.
- [ ] Confirm the exact street address (see the mismatch below).
- [ ] Publish customer reviews only when authentic text and permission to publish are available.
- [ ] Have a Tamil speaker proofread all Tamil copy and the legal text.
- [ ] Confirm the phone number answers calls and WhatsApp 24×7.
- [ ] Confirm the final URL of the ad's landing page matches the domain in the ad.
- [ ] Remove or redirect the old three websites so the ad account has one landing site only.
- [ ] Add the Google Ads tag and conversion labels via environment variables.
- [ ] Run Lighthouse on the live URL and review the results.
- [ ] Confirm the live page is accessible to users and Google Ads crawlers in the targeted locations.

## Assumptions and open item

- The brief's supplied address is used in the site and structured data: No. 10, Perumal Koil Street, SV Koil Street, Ambattur, Chennai, Tamil Nadu 600053.
- The Udyam certificate is reported to show a different address: No. 14, Perumal Koil Street, Shanthi Valluvar Nagar, Ambattur/Oragadam, 600053. Confirm which address belongs on the landing page and business profile before the campaign runs.
- The phone number is assumed to support both calls and WhatsApp, and the stated 24×7 availability and Chennai-wide coverage are assumed to be accurate. Confirm these with the client.
- The email is a placeholder pending client confirmation.
- No real customer reviews were supplied, so no reviews or customer-count claims are shown.
- The Udyam claim and number are omitted because the reported certificate address differs from the site address. Add the number only after confirming the certificate belongs to this business and resolving the address.
- The unconfirmed email is omitted from the public page until verified.
- No analytics or advertising tag is assumed to be enabled until the client supplies the Ads ID and conversion labels.
- The legal copy is a draft for client/legal review, not legal advice.
