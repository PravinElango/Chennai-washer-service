import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { business } from './config/business.js';
import { brands } from './config/brands.js';
import { areas } from './config/areas.js';
import { testimonials } from './config/testimonials.js';
import { useLanguage } from './i18n/LanguageContext.jsx';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { buildWhatsAppLink } from './utils/links.js';
import { initializeTracking, trackConversion } from './utils/analytics.js';
import Icon from './components/Icon.jsx';
import Logo from './components/Logo.jsx';
import LegalModal from './components/LegalModal.jsx';
import LanguageToggle from './components/LanguageToggle.jsx';

const Chatbot = lazy(() => import('./components/Chatbot/Chatbot.jsx'));

const serviceIcons = ['repair', 'setup', 'spin', 'drop', 'power', 'sound', 'panel', 'door'];
const trustIcons = ['clock', 'pin', 'brands', 'home'];
const whyIcons = ['clock', 'pin', 'brands', 'setup', 'message'];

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

function WhatsappLink({ children, className = 'text-link', message, ariaLabel }) {
  const { t, format } = useLanguage();
  const href = useMemo(() => buildWhatsAppLink(format(message || t.whatsappMessage, { brand: '__', problem: '__', area: '__' })), [format, message, t.whatsappMessage]);
  return <ActionLink kind="whatsapp" href={href} className={className} ariaLabel={ariaLabel}>{children}</ActionLink>;
}

function WashingMachineArt() {
  const { t } = useLanguage();
  return (
    <svg className="hero-art" viewBox="0 0 520 420" role="img" aria-label={t.hero.illustration} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="267" cy="362" rx="184" ry="22" fill="#BFE2DF" />
      <path d="M73 138c18-60 74-99 135-104 55-5 77 23 126 29 53 6 98-11 120 25 25 40-5 78-1 129 4 51 36 82 10 123-25 41-86 13-132 28-50 17-66 53-124 42-54-10-64-49-110-66-48-18-106-6-112-51-7-46 62-79 88-135Z" fill="#D5EEEC" />
      <path d="M150 83h168a23 23 0 0 1 23 23v226a23 23 0 0 1-23 23H150a23 23 0 0 1-23-23V106a23 23 0 0 1 23-23Z" fill="#FBFAF7" stroke="#0F5C63" strokeWidth="5" />
      <path d="M127 122h214" stroke="#0F5C63" strokeWidth="5" />
      <circle cx="161" cy="103" r="7" fill="#C93F12" />
      <circle cx="184" cy="103" r="7" fill="#1A8A8F" />
      <rect x="214" y="96" width="77" height="14" rx="7" fill="#EAF6F5" />
      <circle cx="234" cy="232" r="78" fill="#EAF6F5" stroke="#0F5C63" strokeWidth="7" />
      <circle cx="234" cy="232" r="59" fill="#C2E5E2" stroke="#1A8A8F" strokeWidth="4" />
      <path d="M198 251c6-31 43-55 71-39 20 11 21 35 5 51-19 19-53 17-76-12Z" fill="#FBFAF7" opacity=".86" />
      <path d="M181 319h107" stroke="#D9E4E3" strokeWidth="4" strokeLinecap="round" />
      <path d="M373 119c4-19 17-30 34-31-10 11-12 23-8 32 4 10 15 15 29 13-12 14-31 18-45 10-12-7-16-15-10-24Z" fill="#1A8A8F" />
      <path d="m378 167 8-23 18 6-8 23-21 20-13-13 16-13Z" fill="#C93F12" stroke="#B13510" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="400" cy="150" r="5" fill="#FBFAF7" />
      <path d="M100 179c7-13 12-23 12-30a12 12 0 1 0-24 0c0 7 5 17 12 30Z" fill="#1A8A8F" opacity=".75" />
      <path d="M382 296c5-9 8-16 8-21a9 9 0 1 0-18 0c0 5 3 12 8 21Z" fill="#C93F12" opacity=".78" />
      <path d="M88 280c11 0 17-6 17-17 0 11 6 17 17 17-11 0-17 6-17 17 0-11-6-17-17-17Z" fill="#0F5C63" opacity=".5" />
      <path d="M420 229c8 0 12-4 12-12 0 8 4 12 12 12-8 0-12 4-12 12 0-8-4-12-12-12Z" fill="#0F5C63" opacity=".5" />
    </svg>
  );
}

function Header() {
  const { t, format } = useLanguage();
  return (
    <header className="site-header" id="top">
      <div className="header-inner wrap">
        <Logo />
        <nav className="desktop-nav" aria-label={t.accessibility.primaryNavigation}>
          <a href="#services">{t.nav.services}</a>
          <a href="#brands">{t.nav.brands}</a>
          <a href="#areas">{t.nav.areas}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <div className="header-actions">
          <LanguageToggle />
          <CallLink className="button button--small button--call">
            <span className="header-call-full">{format(t.callPhone, { phone: business.phoneDisplay })}</span>
            <span className="header-call-short">{t.callShort}</span>
          </CallLink>
        </div>
      </div>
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
          <p className="hero-lede">{format(t.hero.body, { availability: business.availability, serviceArea: business.serviceArea })}</p>
          <div className="hero-actions">
            <CallLink className="button button--call"><Icon name="arrow" />{format(t.hero.call, { phone: business.phoneDisplay })}</CallLink>
            <WhatsappLink className="button button--whatsapp"><Icon name="message" />{t.hero.whatsapp}</WhatsappLink>
          </div>
          <div className="hero-bottomline">
            <span className="availability-badge"><Icon name="clock" />{format(t.hero.open, { availability: business.availability, serviceArea: business.serviceArea })}</span>
            <span className="independence-note"><Icon name="check" />{t.hero.independent}</span>
          </div>
        </div>
        <div className="hero-visual" data-reveal><WashingMachineArt /></div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const { t, format } = useLanguage();
  return (
    <div className="trust-strip" aria-label={format(t.hero.eyebrow)}>
      <div className="trust-inner wrap">
        {t.trust.map((item, index) => (
          <div className="trust-item" key={item}><span className="trust-icon"><Icon name={trustIcons[index]} /></span><span>{format(item)}</span></div>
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
            <article className="service-card" key={item.title} data-reveal>
              <span className="service-icon"><Icon name={serviceIcons[index]} /></span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <CallLink className="card-link" ariaLabel={`${t.services.call}: ${item.title}`}>
                {t.services.call}<Icon name="arrow" />
              </CallLink>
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
          {t.symptoms.items.map((symptom) => (
            <WhatsappLink
              className="symptom-chip"
              key={symptom}
              message={t.whatsappMessage.replace('{brand}', '__').replace('{problem}', symptom).replace('{area}', '__')}
              ariaLabel={format(t.symptoms.iconLabel, { symptom })}
            >
              <span className="symptom-dot" />{symptom}<Icon name="arrow" />
            </WhatsappLink>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandMarquee() {
  const { t, format } = useLanguage();
  const rows = [brands.slice(0, 13), brands.slice(13)];
  return (
    <section className="section brand-section section-aqua-soft" id="brands" aria-labelledby="brands-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.brands.eyebrow}</p>
          <h2 id="brands-heading">{t.brands.title}</h2>
        </div>
      </div>
      <div className="brand-marquee wrap" tabIndex="0" role="group" aria-label={t.brands.listLabel}>
        {rows.map((row, rowIndex) => (
          <div className={`marquee-row${rowIndex ? ' marquee-row--reverse' : ''}`} key={rowIndex} aria-hidden="true">
            <div className="marquee-track">
              {row.map((brand) => <span className="brand-chip" key={brand}>{brand}</span>)}
              {row.map((brand) => <span className="brand-chip" key={`${brand}-copy`}>{brand}</span>)}
            </div>
          </div>
        ))}
      </div>
      <div className="wrap">
        <p className="disclaimer-line" data-reveal>{format(t.brands.disclaimer)}</p>
      </div>
    </section>
  );
}

function Steps() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" aria-labelledby="steps-heading">
      <div className="wrap steps-layout">
        <div className="section-heading section-heading--left" data-reveal>
          <p className="eyebrow">{t.steps.eyebrow}</p>
          <h2 id="steps-heading">{t.steps.title}</h2>
        </div>
        <ol className="timeline">
          {t.steps.items.map((step, index) => (
            <li className="timeline-item" key={step.title} data-reveal>
              <span className="timeline-number">0{index + 1}</span>
              <div><h3>{format(step.title)}</h3><p>{format(step.body)}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServiceAreas() {
  const { language, t, format } = useLanguage();
  return (
    <section className="section section-cream" id="areas" aria-labelledby="areas-heading">
      <div className="wrap area-layout">
        <div className="area-intro" data-reveal>
          <span className="area-pin"><Icon name="pin" /></span>
          <p className="eyebrow">{t.areas.eyebrow}</p>
          <h2 id="areas-heading">{format(t.areas.title)}</h2>
          <p>{format(t.areas.intro)}</p>
          <CallLink className="text-link">{t.callShort}<Icon name="arrow" /></CallLink>
        </div>
        <div className="area-content" data-reveal>
          <ul className="area-cloud" aria-label={t.areas.listLabel}>
            {areas.map((area) => <li className="area-chip" key={area.en}>{area[language]}</li>)}
          </ul>
          <p className="area-note"><Icon name="check" />{format(t.areas.note)}</p>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const { t, format } = useLanguage();
  return (
    <section className="section section-paper" aria-labelledby="why-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.why.eyebrow}</p>
          <h2 id="why-heading">{t.why.title}</h2>
        </div>
        <div className="why-grid">
          {t.why.items.map((item, index) => (
            <article className="why-item" key={item.title} data-reveal>
              <span className="why-icon"><Icon name={whyIcons[index]} /></span>
              <div><h3>{format(item.title)}</h3><p>{format(item.body)}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { language, t, format } = useLanguage();
  const showSampleCaption = testimonials.some((item) => item.isSample);
  return (
    <section className="section section-aqua-soft" aria-labelledby="testimonials-heading">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{t.testimonials.eyebrow}</p>
          <h2 id="testimonials-heading">{t.testimonials.title}</h2>
          {showSampleCaption && <p className="sample-caption">{t.testimonials.caption}</p>}
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.id} aria-label={format(t.testimonials.itemLabel, { name: item[language === 'en' ? 'nameEn' : 'nameTa'], area: item[language === 'en' ? 'areaEn' : 'areaTa'] })} data-reveal>
              {item.isSample && <span className="sample-badge">{t.testimonials.sample}</span>}
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{item[language === 'en' ? 'textEn' : 'textTa']}</blockquote>
              <div className="testimonial-person">
                <span className="person-avatar"><Icon name="home" /></span>
                <span><strong>{item[language === 'en' ? 'nameEn' : 'nameTa']}</strong><span>{item[language === 'en' ? 'areaEn' : 'areaTa']}</span></span>
              </div>
            </article>
          ))}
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
        </div>
        <div className="faq-list" data-reveal>
          {t.faq.items.map((item) => {
            const answer = format(item.a, { phone: business.phoneDisplay });
            return (
              <details className="faq-item" key={item.q}>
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
          <p>{format(t.finalCta.sub, { availability: business.availability, serviceArea: business.serviceArea })}</p>
        </div>
        <div className="final-cta-actions">
          <CallLink className="button button--call button--large"><Icon name="arrow" />{format(t.finalCta.call, { phone: business.phoneDisplay })}</CallLink>
          <WhatsappLink className="button button--whatsapp button--large"><Icon name="message" />{t.finalCta.whatsapp}</WhatsappLink>
        </div>
      </div>
    </section>
  );
}

function Footer({ onOpenLegal }) {
  const { t, format } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand-column">
          <Logo />
          <p className="footer-availability"><Icon name="clock" />{format(t.footer.open, { availability: business.availability })}</p>
          {business.showUdyam && <p className="udyam-line">{business.udyamLabel}</p>}
        </div>
        <div className="footer-details">
          <h2>{t.footer.legalLabel}</h2>
          <div className="footer-detail-row"><Icon name="pin" /><div><span>{t.footer.address}</span><address>{business.address.full}</address></div></div>
          <div className="footer-detail-row"><Icon name="message" /><div><span>{t.footer.call} / {t.footer.whatsapp}</span><p><CallLink>{business.phoneDisplay}</CallLink></p></div></div>
          <div className="footer-detail-row"><Icon name="arrow" /><div><span>{t.footer.email}</span><p><a href={`mailto:${business.email}`}>{business.email}</a></p></div></div>
        </div>
        <div className="footer-legal-links">
          <h2>{t.footer.legalLabel}</h2>
          <button type="button" onClick={() => onOpenLegal('privacy')}>{t.footer.privacy}<Icon name="arrow" /></button>
          <button type="button" onClick={() => onOpenLegal('terms')}>{t.footer.terms}<Icon name="arrow" /></button>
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
      <CallLink className="button button--call" ariaLabel={format(t.callPhone, { phone: business.phoneDisplay })}><Icon name="arrow" />{t.callShort}</CallLink>
      <WhatsappLink className="button button--whatsapp"><Icon name="message" />{t.whatsappShort}</WhatsappLink>
    </div>
  );
}

function App() {
  const { t, format } = useLanguage();
  const reducedMotion = useReducedMotion();
  const chatButtonRef = useRef(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(null);

  const closeChat = useCallback(() => {
    setChatOpen(false);
    window.requestAnimationFrame(() => chatButtonRef.current?.focus());
  }, []);

  const openLegal = useCallback((which) => setLegalOpen(which), []);
  const closeLegal = useCallback(() => setLegalOpen(null), []);

  useEffect(() => {
    initializeTracking();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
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
  }, [reducedMotion]);

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <Header />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Services />
        <Symptoms />
        <BrandMarquee />
        <Steps />
        <ServiceAreas />
        <WhyChooseUs />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer onOpenLegal={openLegal} />
      <StickyMobileBar />
      <button
        ref={chatButtonRef}
        className={`chat-launcher${chatOpen ? ' chat-launcher--open' : ''}`}
        type="button"
        aria-label={chatOpen ? t.chatbot.close : t.chatbot.open}
        aria-expanded={chatOpen}
        aria-controls="faq-chat-panel"
        onClick={() => (chatOpen ? closeChat() : setChatOpen(true))}
      >
        {chatOpen ? <span aria-hidden="true">×</span> : <Icon name="chat" />}
      </button>
      {chatOpen && <Suspense fallback={null}><Chatbot onClose={closeChat} /></Suspense>}
      {legalOpen && <LegalModal kind={legalOpen} onClose={closeLegal} />}
    </>
  );
}

export default App;
