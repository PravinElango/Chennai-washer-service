import { Suspense, lazy, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { business } from './config/business.js';
import { brands } from './config/brands.js';
import { useLanguage } from './i18n/LanguageContext.jsx';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { initializeTracking, trackConversion } from './utils/analytics.js';
import { WhatsAppComposerContext } from './context/WhatsAppComposerContext.jsx';
import Icon from './components/Icon.jsx';
import Logo from './components/Logo.jsx';
import WhatsAppAction from './components/WhatsAppAction.jsx';
import LegalPage from './components/LegalPages.jsx';
import WhatsAppRequest from './components/WhatsAppRequest.jsx';

const Chatbot = lazy(() => import('./components/Chatbot/Chatbot.jsx'));

const serviceIcons = ['repair', 'setup', 'spin', 'drop', 'power', 'sound', 'panel', 'door'];
const trustIcons = ['clock', 'pin', 'brands', 'check'];
const whyIcons = ['clock', 'pin', 'brands', 'setup', 'message'];
const aboutIcons = ['home', 'shield', 'pin', 'message'];

const KNOWN_ROUTES = ['/', '/about', '/contact', '/privacy-policy', '/terms', '/refund-policy', '/warranty-policy'];
const SITE_ORIGIN = business.siteUrl;
const contactLine = business.showEmail ? `Email ${business.email}. ` : '';
const ROUTE_META = {
  '/about': {
    title: `About Us | ${business.name}`,
    description: `Chennai Service Centre is operated by ${business.legalName}, an independent washing machine repair and home service covering ${business.serviceArea}. Call or WhatsApp ${business.phoneDisplay}.`,
  },
  '/contact': {
    title: `Contact Us | ${business.name}`,
    description: `Call or WhatsApp ${business.phoneDisplay} for washing machine repair in ${business.address.city}. ${contactLine}Service coverage: ${business.serviceArea}.`,
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${business.name}`,
    description: `How ${business.name} handles your information when you use the WhatsApp request composer and this website.`,
  },
  '/terms': {
    title: `Terms & Conditions | ${business.name}`,
    description: `Terms for washing machine repair, installation and uninstallation services from ${business.name}.`,
  },
  '/refund-policy': {
    title: `Cancellation & Refund Policy | ${business.name}`,
    description: `Cancellation and refund information for washing machine service bookings with ${business.name}.`,
  },
  '/warranty-policy': {
    title: `Service & Spare-Parts Warranty Policy | ${business.name}`,
    description: `Warranty coverage, duration and exclusions for repairs and spare parts from ${business.name}.`,
  },
};
const NOT_FOUND_META = {
  title: `Page Not Found | ${business.name}`,
  description: `The page you requested is not available on ${business.name}.`,
};

const machineTypesMeta = `${business.machineTypes.en[0]}, ${business.machineTypes.en[1].toLowerCase()} and ${business.machineTypes.en[2].toLowerCase()}`;

function replaceSeoTokens(value) {
  return value
    .replaceAll('{name}', business.name)
    .replaceAll('{phone}', business.phoneDisplay)
    .replaceAll('{serviceArea}', business.serviceArea)
    .replaceAll('{availability}', business.callHours)
    .replaceAll('{availabilitySeo}', business.callHours.replace('×', 'x'))
    .replaceAll('{city}', business.address.city)
    .replaceAll('{machineTypesMeta}', machineTypesMeta);
}

const HOME_META = {
  title: replaceSeoTokens(business.seo.title),
  description: replaceSeoTokens(business.seo.description),
};

function setMetaTag(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonicalHref(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function ActionLink({ kind, href, children, className, ariaLabel, onClick }) {
  const { t, format } = useLanguage();
  const isCall = kind === 'call';
  const label = ariaLabel || format(isCall ? t.accessibility.callBusiness : t.accessibility.whatsappBusiness, { name: business.name });
  return (
    <a
      className={className}
      href={href}
      aria-label={label}
      onClick={() => {
        trackConversion(kind);
        onClick?.();
      }}
      {...(!isCall ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

function CallLink({ children, className = 'text-link', ariaLabel }) {
  return <ActionLink kind="call" href={business.phoneHref} className={className} ariaLabel={ariaLabel}>{children}</ActionLink>;
}

function WashingMachineArt() {
  const { t } = useLanguage();
  return (
    <svg className="hero-art" viewBox="0 0 540 440" role="img" aria-label={t.hero.illustration} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="heroBackdrop" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".85" />
          <stop offset="65%" stopColor="#CBEAE7" stopOpacity=".65" />
          <stop offset="100%" stopColor="#CBEAE7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="washerBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5F9F8" />
          <stop offset="100%" stopColor="#DFECEA" />
        </linearGradient>
        <linearGradient id="washerPanel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EAF3F2" />
        </linearGradient>
        <linearGradient id="chromeRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4F0EE" />
          <stop offset="45%" stopColor="#93B7B5" />
          <stop offset="100%" stopColor="#0F5C63" />
        </linearGradient>
        <radialGradient id="drumDepth" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#D9F1EF" />
          <stop offset="55%" stopColor="#94CECA" />
          <stop offset="100%" stopColor="#146970" />
        </radialGradient>
        <linearGradient id="waterSwirl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#45B5B8" stopOpacity=".72" />
          <stop offset="100%" stopColor="#0F5C63" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="badgeCard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F0F8F7" />
        </linearGradient>
        <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#083A42" floodOpacity=".14" />
        </filter>
        <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#083A42" floodOpacity=".13" />
        </filter>
      </defs>

      {/* Ambient backdrop & ground shadow */}
      <circle cx="270" cy="215" r="196" fill="url(#heroBackdrop)" />
      <ellipse cx="255" cy="390" rx="158" ry="18" fill="#B5DCD8" opacity=".75" />

      {/* Machine feet */}
      <rect x="150" y="372" width="26" height="14" rx="5" fill="#0B3E44" />
      <rect x="334" y="372" width="26" height="14" rx="5" fill="#0B3E44" />

      {/* Main washing machine chassis */}
      <g filter="url(#softShadow)">
        <rect x="128" y="54" width="254" height="324" rx="28" fill="url(#washerBody)" stroke="#0F5C63" strokeWidth="4.5" />
        {/* Side depth highlight */}
        <path d="M358 58c12 3 20 13 20 26v264c0 13-8 23-20 26" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity=".7" />
        {/* Top control panel */}
        <path d="M130 82c0-14 11-26 26-26h198c15 0 26 12 26 26v34H130V82Z" fill="url(#washerPanel)" />
        <line x1="128" y1="116" x2="382" y2="116" stroke="#0F5C63" strokeWidth="3.5" />
      </g>

      {/* Detergent drawer */}
      <rect x="148" y="72" width="66" height="30" rx="8" fill="#E3F0EE" stroke="#9FC3C0" strokeWidth="1.5" />
      <line x1="164" y1="87" x2="198" y2="87" stroke="#0F5C63" strokeWidth="2.5" strokeLinecap="round" opacity=".55" />

      {/* Center program dial */}
      <circle cx="255" cy="87" r="16" fill="#FFFFFF" stroke="#0F5C63" strokeWidth="3" />
      <circle cx="255" cy="87" r="10" fill="#EAF6F5" />
      <line x1="255" y1="87" x2="262" y2="79" stroke="#C93F12" strokeWidth="2.8" strokeLinecap="round" />

      {/* Digital LED display */}
      <rect x="288" y="73" width="72" height="28" rx="8" fill="#083A42" />
      <circle cx="303" cy="87" r="4" fill="#24A95D" />
      <rect x="315" y="82" width="32" height="4" rx="2" fill="#8EE3DF" />
      <rect x="315" y="89" width="22" height="3.5" rx="1.75" fill="#4DBEC1" opacity=".8" />

      {/* Front-load door assembly */}
      <circle cx="255" cy="242" r="95" fill="#E1F1EF" stroke="#0F5C63" strokeWidth="4" />
      <circle cx="255" cy="242" r="88" fill="none" stroke="url(#chromeRim)" strokeWidth="10" />
      <circle cx="255" cy="242" r="76" fill="url(#drumDepth)" stroke="#0F5C63" strokeWidth="3" />

      {/* Inner drum ring & perforations */}
      <circle className="drum-ring" cx="255" cy="242" r="56" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 8" opacity=".45" />
      <circle cx="255" cy="242" r="24" fill="#0F5C63" opacity=".18" />

      {/* Swirling water wave inside drum */}
      <path className="hero-water-sway" d="M181 248c20-16 44 10 74-2 29-12 52 10 74-3-4 40-36 70-74 70s-70-28-74-65Z" fill="url(#waterSwirl)" />
      {/* Foam / bubbles */}
      <circle cx="216" cy="262" r="7" fill="#FFFFFF" opacity=".85" />
      <circle cx="232" cy="272" r="4.5" fill="#FFFFFF" opacity=".75" />
      <circle cx="286" cy="260" r="6" fill="#FFFFFF" opacity=".8" />
      <circle cx="272" cy="274" r="3.5" fill="#FFFFFF" opacity=".7" />

      {/* Glass specular reflection */}
      <path d="M196 218c10-28 38-46 68-42" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity=".72" />
      <circle cx="190" cy="231" r="3.5" fill="#FFFFFF" opacity=".72" />

      {/* Door handle */}
      <rect x="336" y="224" width="12" height="36" rx="6" fill="#0F5C63" />
      <rect x="339" y="230" width="4" height="24" rx="2" fill="#8EE3DF" opacity=".7" />

      {/* Bottom service panel seam */}
      <rect x="148" y="346" width="44" height="14" rx="4" fill="#E3F0EE" stroke="#B6D2CF" strokeWidth="1.5" />

      {/* Floating repair wrench card (top right) */}
      <g transform="translate(362 96)">
        <g className="hero-badge-float hero-badge-float--wrench" filter="url(#cardShadow)">
          <rect x="0" y="0" width="76" height="76" rx="20" fill="url(#badgeCard)" stroke="#CBE0DD" strokeWidth="2" />
          <path d="M47 21a11 11 0 0 0-14 14L20 48a4.5 4.5 0 0 0 6.4 6.4l13-13A11 11 0 0 0 53 27l-6 6-4.5-4.5 6-6Z" fill="#C93F12" stroke="#9B2D0B" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="51" r="2.5" fill="#FFFFFF" />
        </g>
      </g>

      {/* Floating verified check badge (bottom left) */}
      <g transform="translate(78 242)">
        <g className="hero-badge-float hero-badge-float--check" filter="url(#cardShadow)">
          <rect x="0" y="0" width="66" height="66" rx="18" fill="url(#badgeCard)" stroke="#CBE0DD" strokeWidth="2" />
          <circle cx="33" cy="33" r="18" fill="#168F4A" />
          <path d="m25 33 5.5 5.5L41 27.5" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Subtle sparkle accents */}
      <path d="M432 232c6 0 10-4 10-10 0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10Z" fill="#0F5C63" opacity=".45" />
      <path d="M98 142c5 0 8-3 8-8 0 5 3 8 8 8-5 0-8 3-8 8 0-5-3-8-8-8Z" fill="#1A8A8F" opacity=".55" />
    </svg>
  );
}

function Header({ activeSection, scrollProgress }) {
  const { t, format } = useLanguage();
  return (
    <header className="site-header" id="top">
      <div className="header-inner wrap">
        <Logo />
        <nav className="desktop-nav" aria-label={t.accessibility.primaryNavigation}>
          <a href="#services" className={activeSection === 'services' ? 'is-active' : undefined}>{t.nav.services}</a>
          <a href="#brands" className={activeSection === 'brands' ? 'is-active' : undefined}>{t.nav.brands}</a>
          <a href="#about" className={activeSection === 'about' ? 'is-active' : undefined}>{t.nav.about}</a>
          <a href="#contact" className={activeSection === 'contact' ? 'is-active' : undefined}>{t.nav.contact}</a>
        </nav>
        <div className="header-actions">
          <CallLink className="button button--small button--call">
            <Icon name="phone" />
            <span className="header-call-full">{format(t.callPhone, { phone: business.phoneDisplay })}</span>
            <span className="header-call-short">{t.callShort}</span>
          </CallLink>
        </div>
      </div>
      <progress className="scroll-progress" value={scrollProgress} max="100" aria-hidden="true" />
    </header>
  );
}

function Hero() {
  const { t, format } = useLanguage();
  return (
    <section className="hero section-aqua" aria-labelledby="hero-heading">
      <div className="hero-inner wrap">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow"><span className="eyebrow-mark" />{format(t.hero.eyebrow)}</p>
          <h1 id="hero-heading">{t.hero.title}</h1>
          <p className="hero-lede">{format(t.hero.body)}</p>
          <div className="hero-actions">
            <CallLink className="button button--call"><Icon name="phone" />{format(t.hero.call, { phone: business.phoneDisplay })}</CallLink>
            <WhatsAppAction className="button button--whatsapp"><Icon name="message" />{t.hero.whatsapp}</WhatsAppAction>
          </div>
          <div className="hero-bottomline">
            <span className="availability-badge"><Icon name="clock" />{format(t.hero.open)}</span>
            {business.showUdyam && <span className="availability-badge msme-badge"><Icon name="shield" />{t.hero.msme}</span>}
          </div>
        </div>
        <div className="hero-visual" data-reveal><WashingMachineArt /></div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const { t, format } = useLanguage();
  const trustItems = business.showUdyam
    ? [...t.trust.slice(0, 3), t.hero.msme]
    : t.trust;
  return (
    <div className="trust-strip" aria-label={format(t.hero.eyebrow)}>
      <div className="trust-inner wrap">
        {trustItems.map((item, index) => (
          <div className="trust-item" key={index}><span className="trust-icon"><Icon name={trustIcons[index]} /></span><span>{format(item)}</span></div>
        ))}
      </div>
    </div>
  );
}

function Services() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" id="services" aria-labelledby="services-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 id="services-heading">{t.services.title}</h2>
          <p>{t.services.intro}</p>
        </div>
        <div className="service-grid">
          {t.services.items.map((item, index) => (
            <article className="service-card" key={index} data-reveal>
              <span className="service-icon"><Icon name={serviceIcons[index]} /></span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Symptoms() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-cream" aria-labelledby="symptoms-heading">
      <div className="wrap symptoms-layout">
        <div className="section-heading section-heading--left" data-reveal>
          <p className="eyebrow">{t.symptoms.eyebrow}</p>
          <h2 id="symptoms-heading">{t.symptoms.title}</h2>
          <p>{t.symptoms.intro}</p>
        </div>
        <div className="symptom-grid" data-reveal>
          {t.symptoms.items.map((symptom, index) => (
            <WhatsAppAction
              className="symptom-chip"
              key={index}
              problem={symptom}
              ariaLabel={format(t.symptoms.iconLabel, { symptom })}
            >
              <span className="symptom-dot" />{symptom}<Icon name="arrow" />
            </WhatsAppAction>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandMarquee() {
  const { t, format } = useLanguage();
  const midpoint = Math.ceil(brands.length / 2);
  const rows = [brands.slice(0, midpoint), brands.slice(midpoint)];
  return (
    <section className="section brand-section section-aqua-soft" id="brands" aria-labelledby="brands-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.brands.eyebrow}</p>
          <h2 id="brands-heading">{t.brands.title}</h2>
        </div>
      </div>
      <div className="brand-marquee wrap" tabIndex="0" role="group" aria-label={t.brands.listLabel}>
        {rows.map((row, rowIndex) => {
          const half = [...row, ...row, ...row, ...row];
          return (
            <div className={`marquee-row${rowIndex ? ' marquee-row--reverse' : ''}`} key={rowIndex} aria-hidden="true">
              <div className="marquee-track">
                {half.map((brand, i) => <span className="brand-chip" key={`a-${i}`}>{brand}</span>)}
                {half.map((brand, i) => <span className="brand-chip" key={`b-${i}`}>{brand}</span>)}
              </div>
            </div>
          );
        })}
      </div>
      <ul className="sr-only">
        {brands.map((brand, i) => <li key={i}>{brand}</li>)}
      </ul>
      <div className="wrap">
        <p className="disclaimer-line" data-reveal>{format(t.brands.disclaimer)}</p>
      </div>
    </section>
  );
}

function ServiceAreas() {
  const { t, format } = useLanguage();
  const openWhatsAppRequest = useContext(WhatsAppComposerContext);
  return (
    <section className="section section-cream" id="areas" aria-labelledby="areas-heading">
      <div className="wrap area-layout">
        <div className="area-intro" data-reveal>
          <span className="area-pin"><Icon name="pin" /></span>
          <p className="eyebrow">{t.areas.eyebrow}</p>
          <h2 id="areas-heading">{format(t.areas.title)}</h2>
          <p>{format(t.areas.intro)}</p>
          <CallLink className="text-link"><Icon name="phone" />{t.callShort}<Icon name="arrow" /></CallLink>
        </div>
        <div className="area-coverage-card" data-reveal>
          <div className="area-coverage-content">
            <div>
              <span className="area-pin"><Icon name="pin" /></span>
              <p className="eyebrow">{t.areas.coverageLabel}</p>
              <h3>{format('{serviceArea}')}</h3>
              <p className="area-note"><Icon name="check" />{t.areas.note}</p>
            </div>
            <WhatsAppAction className="button button--whatsapp">{t.areas.messageAction}<Icon name="message" /></WhatsAppAction>
          </div>
          <ul className="area-localities" aria-label={t.areas.coverageLabel}>
            {t.areas.localities.map((locality, index) => (
              <li key={index}>
                <button
                  type="button"
                  className="area-locality-pill"
                  onClick={() => openWhatsAppRequest({ area: locality })}
                >
                  {locality}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" id="about" aria-labelledby="about-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 id="about-heading">{format(t.about.title)}</h2>
          <p>{format(t.about.intro)}</p>
        </div>
        <div className="about-grid">
          {t.about.items.map((item, index) => (
            <article className="why-item" key={index} data-reveal>
              <span className="why-icon"><Icon name={aboutIcons[index]} /></span>
              <div><h3>{format(item.title)}</h3><p>{format(item.body)}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" id="why" aria-labelledby="why-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.why.eyebrow}</p>
          <h2 id="why-heading">{t.why.title}</h2>
        </div>
        <div className="why-grid">
          {t.why.items.map((item, index) => (
            <article className="why-item" key={index} data-reveal>
              <span className="why-icon"><Icon name={whyIcons[index]} /></span>
              <div><h3>{format(item.title)}</h3><p>{format(item.body)}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequestGuide() {
  const { t } = useLanguage();
  return (
    <section className="section section-aqua-soft" aria-labelledby="request-guide-heading">
      <div className="wrap">
        <div className="request-guide" data-reveal>
          <div className="request-guide-copy">
            <p className="eyebrow">{t.requestGuide.eyebrow}</p>
            <h2 id="request-guide-heading">{t.requestGuide.title}</h2>
            <p>{t.requestGuide.intro}</p>
            <WhatsAppAction className="button button--whatsapp"><Icon name="message" />{t.requestGuide.action}</WhatsAppAction>
          </div>
          <ul className="request-guide-list">
            {t.requestGuide.items.map((item, index) => (
              <li key={index}>
                <span>{`0${index + 1}`}</span>
                <div><strong>{item.title}</strong><p>{item.body}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" id="faq" aria-labelledby="faq-heading">
      <div className="wrap faq-layout">
        <div className="section-heading section-heading--left" data-reveal>
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2 id="faq-heading">{t.faq.title}</h2>
          <p>{t.faq.intro}</p>
          <div className="faq-aside-card">
            <p className="faq-aside-meta"><Icon name="clock" />{format(t.hero.open)}</p>
            <div className="faq-aside-actions">
              <CallLink className="button button--small button--call"><Icon name="phone" />{format(t.callPhone, { phone: business.phoneDisplay })}</CallLink>
              <WhatsAppAction className="button button--small button--whatsapp"><Icon name="message" />{t.whatsappShort}</WhatsAppAction>
            </div>
          </div>
        </div>
        <div className="faq-list" data-reveal>
          {t.faq.items.map((item, index) => {
            const answer = format(item.a, { phone: business.phoneDisplay });
            return (
              <details className="faq-item" key={index}>
            <summary aria-label={format(t.faq.openQuestion, { question: format(item.q) })}>
                  <span>{format(item.q)}</span><span className="faq-plus" aria-hidden="true" />
                </summary>
                <div className="faq-answer"><p>{answer}</p></div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const { t, format } = useLanguage();
  return (
    <section className="final-cta" aria-labelledby="final-cta-heading">
      <div className="wrap final-cta-inner" data-reveal>
        <div className="final-cta-copy">
          <p className="eyebrow eyebrow--light">{t.finalCta.eyebrow}</p>
          <h2 id="final-cta-heading">{t.finalCta.title}</h2>
          <p>{format(t.finalCta.sub)}{business.showUdyam ? ` · ${t.hero.msme}` : ''}</p>
        </div>
        <div className="final-cta-actions">
          <CallLink className="button button--call button--large"><Icon name="phone" />{format(t.finalCta.call, { phone: business.phoneDisplay })}</CallLink>
          <WhatsAppAction className="button button--whatsapp button--large"><Icon name="message" />{t.finalCta.whatsapp}</WhatsAppAction>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t, format } = useLanguage();
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-main">
        <div className="footer-brand-column">
          <Logo />
          <p className="footer-availability"><Icon name="clock" />{format(t.footer.open, { availability: business.callHours })}</p>
          {business.showUdyam && <p className="udyam-line"><Icon name="shield" />{t.hero.msme}</p>}
          <p className="footer-note">{t.footer.taglineNote}</p>
        </div>
        <div className="footer-details">
          <h2>{t.footer.contactLabel}</h2>
          <div className="footer-detail-row"><Icon name="pin" /><div><span>{t.footer.address}</span><address>{business.address.full.replace(`, ${business.address.city} ${business.address.postalCode}`, '')}<br />{business.address.city} {business.address.postalCode}</address></div></div>
          <div className="footer-detail-row"><Icon name="message" /><div><span>{t.footer.call} / {t.footer.whatsapp}</span><p><CallLink>{business.phoneDisplay}</CallLink></p></div></div>
          {business.showEmail && <div className="footer-detail-row"><Icon name="arrow" /><div><span>{t.footer.email}</span><p><a href={`mailto:${business.email}`}>{business.email}</a></p></div></div>}
        </div>
        <div className="footer-legal-links">
          <h2>{t.footer.legalLabel}</h2>
          <a href="/privacy-policy">
            <span>{t.footer.privacy}</span>
            <Icon name="arrow" />
          </a>
          <a href="/terms">
            <span>{t.footer.terms}</span>
            <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} {business.name}. {t.footer.rights}</p>
          <p className="footer-disclaimer">{format(t.brands.disclaimer)}</p>
      </div>
    </footer>
  );
}

function StickyMobileBar() {
  const { t, format } = useLanguage();
  return (
    <div className="sticky-mobile-bar" aria-label={t.actionBarLabel}>
      <CallLink className="button button--call" ariaLabel={format(t.callPhone, { phone: business.phoneDisplay })}><Icon name="phone" />{t.callShort}</CallLink>
      <WhatsAppAction className="button button--whatsapp"><Icon name="message" />{t.whatsappShort}</WhatsAppAction>
    </div>
  );
}

function NotFound() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" aria-labelledby="not-found-heading">
      <div className="wrap">
        <h1 id="not-found-heading">Page not found</h1>
        <p>The page you requested is not available. Use the links below to return to the home page or contact us directly.</p>
        <div className="hero-actions">
          <a className="button button--call" href="/"><Icon name="arrow" />Back to home</a>
          <CallLink className="button button--call"><Icon name="phone" />{format(t.callPhone, { phone: business.phoneDisplay })}</CallLink>
          <WhatsAppAction className="button button--whatsapp"><Icon name="message" />{t.whatsappShort}</WhatsAppAction>
        </div>
      </div>
    </section>
  );
}

function App() {
  const { t, format } = useLanguage();
  const reducedMotion = useReducedMotion();
  const chatButtonRef = useRef(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const normalizeRoute = (p) => {
    if (!p) return '/';
    const clean = p.split('?')[0].split('#')[0].replace(/\/+$/, '');
    return clean === '' ? '/' : clean;
  };
  const [route, setRoute] = useState(() => (typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'));
  useEffect(() => {
    const onPop = () => setRoute(normalizeRoute(window.location.pathname));
    const onHash = () => { if (window.location.pathname === '/' || window.location.pathname === '') setRoute('/'); };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onHash);
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href');
      if (href?.startsWith('/')) {
        e.preventDefault();
        const target = normalizeRoute(href);
        window.history.pushState({}, '', target);
        setRoute(target);
      } else if (href?.startsWith('#') && window.location.pathname !== '/') {
        e.preventDefault();
        window.history.pushState({}, '', `/${href}`);
        setRoute('/');
      }
    };
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('popstate', onPop); window.removeEventListener('hashchange', onHash); document.removeEventListener('click', onClick); };
  }, []);

  useEffect(() => {
    if (route !== '/' || !window.location.hash) return undefined;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return undefined;
    const frame = window.requestAnimationFrame(() => target.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, [route]);

  const closeChat = useCallback(() => {
    setChatOpen(false);
    window.requestAnimationFrame(() => chatButtonRef.current?.focus());
  }, []);

  const openWhatsAppRequest = useCallback(({ problem = null, area = null } = {}) => {
    setChatOpen(false);
    setWhatsAppRequest({ problem, area });
  }, []);
  const [whatsAppRequest, setWhatsAppRequest] = useState(null);
  const closeWhatsAppRequest = useCallback(() => setWhatsAppRequest(null), []);

  useEffect(() => {
    initializeTracking();
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sectionIds = ['services', 'brands', 'about', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -50% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [route]);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!elements.length) return undefined;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reducedMotion, route]);

  useEffect(() => {
    const isKnown = route === '/' || Object.prototype.hasOwnProperty.call(ROUTE_META, route);
    const meta = isKnown ? (route === '/' ? HOME_META : ROUTE_META[route]) : NOT_FOUND_META;
    const path = route === '/' ? '/' : route;
    const canonicalHref = isKnown ? `${SITE_ORIGIN}${path}` : `${SITE_ORIGIN}/`;
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setCanonicalHref(canonicalHref);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalHref);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
  }, [route]);

  return (
    <WhatsAppComposerContext.Provider value={openWhatsAppRequest}>
      <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <Header activeSection={activeSection} scrollProgress={scrollProgress} />
      <main id="main-content">
        {route === '/' ? (
          <>
        <Hero />
        <TrustStrip />
        <Services />
        <Symptoms />
        <BrandMarquee />
        <About />
        <ServiceAreas />
        <WhyChooseUs />
        <RequestGuide />
        <Faq />
        <FinalCta />
          </>
        ) : KNOWN_ROUTES.includes(route) ? (
          <LegalPage route={route} />
        ) : (
          <NotFound />
        )}
      </main>
      <Footer />
      <StickyMobileBar />
      <button
        ref={chatButtonRef}
        className={`chat-launcher${chatOpen ? ' chat-launcher--open' : ''}`}
        type="button"
        aria-label={chatOpen ? t.chatbot.close : t.chatbot.open}
        aria-expanded={chatOpen}
        aria-controls="faq-chat-panel"
        onClick={() => {
          if (chatOpen) closeChat();
          else setChatOpen(true);
        }}
      >
        {chatOpen ? <span aria-hidden="true">×</span> : <Icon name="chat" />}
      </button>
      {chatOpen && <Suspense fallback={null}><Chatbot onClose={closeChat} /></Suspense>}
      {whatsAppRequest && <WhatsAppRequest initialProblem={whatsAppRequest.problem} initialArea={whatsAppRequest.area} onClose={closeWhatsAppRequest} />}
      </>
    </WhatsAppComposerContext.Provider>
  );
}

export default App;
