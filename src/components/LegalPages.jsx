import { business } from '../config/business.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Icon from './Icon.jsx';

export default function LegalPage({ route }) {
  const { t, format } = useLanguage();
  const pages = {
    '/about': (
      <section className="section section-paper"><div className="wrap">
        <h1>About Us</h1>
        <p>Chennai Service Centre (Operated by {business.legalName})</p>
        {business.showUdyam && <p>Udyam: {business.udyamNumber}</p>}
        <p>Independent non-affiliated technician service model. We service {business.machineTypes.enDisplay} machines across Chennai.</p>
      </div></section>
    ),
    '/contact': (
      <section className="section section-paper"><div className="wrap">
        <h1>Contact Us</h1>
        <p>Phone: <a href={business.phoneHref}>{business.phoneDisplay}</a></p>
        {business.showEmail && <p>Email: <a href={`mailto:${business.email}`}>{business.email}</a></p>}
        <p>Address: {business.address.full}</p>
        <p>Inquiry hours: {business.callHours}</p>
        <p>Visit hours: {business.visitHours}</p>
      </div></section>
    ),
    '/privacy-policy': (
      <section className="section section-paper"><div className="wrap">
        <h1>Privacy Policy</h1>
        <p>The WhatsApp request composer processes selections locally in your browser without storing personal data on this website. Upon handoff, WhatsApp's own terms apply. Optional Google Ads/analytics cookies may be used; you can opt out via browser controls.</p>
        <p>Contact: {business.phoneDisplay}{business.showEmail ? `, ${business.email}` : ''}, {business.address.full}</p>
      </div></section>
    ),
    '/terms': (
      <section className="section section-paper"><div className="wrap">
        <h1>Terms & Conditions</h1>
        <p>Scope: repair, installation, uninstallation. Pre-work estimate discussion and customer approval required. Independent non-affiliated status. Brand trademarks belong to their owners.</p>
      </div></section>
    ),
    '/refund-policy': (
      <section className="section section-paper"><div className="wrap">
        <h1>Cancellation & Refund Policy</h1>
        <p>Before confirming an appointment, contact us to check any visit or inspection charges and ask about applicable cancellation and refund terms. We will confirm any applicable charges and terms before you approve the service.</p>
      </div></section>
    ),
    '/warranty-policy': (
      <section className="section section-paper"><div className="wrap">
        <h1>Service & Spare-Parts Warranty Policy</h1>
        <p>Warranty coverage and duration can depend on the repair and any spare parts used. Ask us to confirm the applicable coverage, duration, and exclusions before approving work.</p>
      </div></section>
    ),
  };
  return pages[route] || null;
}