import { business } from '../config/business.js';
import Icon from './Icon.jsx';

export default function LegalPage({ route }) {
  const pages = {
    '/about': (
      <section className="section section-paper legal-page legal-page--about">
        <div className="wrap">
          <div className="legal-page-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />About the business</p>
            <h1>About Us</h1>
            <p>{business.name} is the customer-facing service brand for washing machine repair and installation in Chennai.</p>
          </div>

          <div className="contact-details-grid">
            <section className="contact-details-card">
              <p className="eyebrow">Business details</p>
              <h2>{business.name}</h2>
              <dl className="contact-details-list">
                <div><dt>Registered business</dt><dd>{business.name}</dd></div>
                <div><dt>Service operator</dt><dd>{business.legalName}</dd></div>
                {business.showUdyam && <div><dt>Udyam Registration Number</dt><dd>{business.udyamNumber}</dd></div>}
                {business.showUdyam && <div><dt>NIC Activity Code</dt><dd>{business.nicCode} — {business.nicActivity}</dd></div>}
              </dl>
            </section>
            <section className="contact-note">
              <span className="contact-card-icon"><Icon name="setup" /></span>
              <h2>Washing machine service in Chennai</h2>
              <p>{business.legalName} provides repair and installation services for {business.machineTypes.enDisplay} washing machines. Call us {business.callHours} to discuss your machine, service availability, and current inspection or service charges.</p>
              <p>Visits depend on the requested service and appointment schedule.</p>
            </section>
          </div>

          <div className="privacy-content about-content">
            <section className="privacy-card">
              <h2>Independent service provider</h2>
              <p>{business.legalName} is an independent third-party home-appliance service provider. We are not affiliated with, authorized by, or an official service center for any washing machine manufacturer.</p>
              <p>Brand names and trademarks are used only to identify products and remain the property of their respective owners. Their mention does not imply affiliation, authorization, or endorsement.</p>
            </section>
            <section className="privacy-card">
              <h2>Charges and service approval</h2>
              <p>Prices are not published on this website. Call us to ask about current inspection or service charges and request a quote before arranging work. Confirm the applicable charges and scope before authorizing service.</p>
            </section>
            <section className="privacy-card">
              <h2>Where we serve</h2>
              <p>Our service area is {business.serviceArea}, Chennai, Tamil Nadu. Availability depends on the requested service and appointment schedule.</p>
            </section>
            <section className="privacy-card">
              <h2>Contact</h2>
              <p>Call <a href={business.phoneHref}>{business.phoneDisplay}</a>{business.showEmail && <> or email <a href={`mailto:${business.email}`}>{business.email}</a></>}.</p>
            </section>
          </div>
        </div>
      </section>
    ),
    '/contact': (
      <section className="section section-paper legal-page legal-page--contact">
        <div className="wrap">
          <div className="legal-page-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />Get in touch</p>
            <h1>Contact {business.name}</h1>
            <p>Reach {business.legalName} to discuss washing machine repair or installation in {business.address.city}.</p>
          </div>

          <div className="contact-cards">
            <a className="contact-card contact-card--link" href={business.phoneHref}>
              <span className="contact-card-icon"><Icon name="phone" /></span>
              <span className="contact-card-label">Call us</span>
              <strong>{business.phoneDisplay}</strong>
              <span className="contact-card-note">Talk with us about your machine and service options.</span>
            </a>
            {business.showEmail && (
              <a className="contact-card contact-card--link" href={`mailto:${business.email}`}>
                <span className="contact-card-icon"><Icon name="message" /></span>
                <span className="contact-card-label">Email</span>
                <strong>{business.email}</strong>
                <span className="contact-card-note">Send us your service inquiry.</span>
              </a>
            )}
            <div className="contact-card">
              <span className="contact-card-icon"><Icon name="pin" /></span>
              <span className="contact-card-label">Service area</span>
              <strong>{business.serviceArea}</strong>
              <span className="contact-card-note">{business.address.city}, {business.address.region}. Visit availability depends on scheduling.</span>
            </div>
          </div>

          <div className="contact-details-grid">
            <section className="contact-details-card">
              <p className="eyebrow">Business details</p>
              <h2>Where to find us</h2>
              <dl className="contact-details-list">
                <div><dt>Registered business</dt><dd>{business.name}</dd></div>
                <div><dt>Service operator</dt><dd>{business.legalName}</dd></div>
                <div><dt>Business address</dt><dd>{business.address.full}</dd></div>
              </dl>
            </section>
            <section className="contact-note">
              <span className="contact-card-icon"><Icon name="message" /></span>
              <h2>Before arranging a visit</h2>
              <p>Prices are not published on this website. Call to ask about current inspection or service charges and request a quote before arranging work.</p>
              <p>This website does not confirm appointments online. The WhatsApp request composer prepares a message for you to review and send through WhatsApp.</p>
            </section>
          </div>
        </div>
      </section>
    ),
    '/privacy-policy': (
      <section className="section section-paper legal-page legal-page--privacy">
        <div className="wrap">
          <div className="legal-page-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />Your information</p>
            <h1>Privacy Policy</h1>
            <p>This policy describes how {business.legalName}, operating the {business.name} service brand, handles information you share when you contact us about washing machine service.</p>
            <span className="legal-updated">Last updated: December 10, 2026</span>
          </div>

          <div className="privacy-layout">
            <div className="privacy-content">
              <section className="privacy-card">
                <h2>Information you provide</h2>
                <p>This website does not submit or store booking details. Its WhatsApp request composer prepares a message in your browser; you choose whether to open WhatsApp and send it. When you call, email, or message us, you may choose to share your name, contact details, service address, appliance information, and a description of the issue.</p>
              </section>
              <section className="privacy-card">
                <h2>How we use information</h2>
                <p>We use information you provide to respond to your inquiry, discuss service availability and charges, arrange a requested visit, and communicate about the service.</p>
              </section>
              <section className="privacy-card">
                <h2>Access and sharing</h2>
                <p>Information is available to the people handling your service request. We do not sell your contact details. WhatsApp processes messages under its own terms and privacy practices. We may disclose information when required by law.</p>
              </section>
              <section className="privacy-card">
                <h2>Retention and requests</h2>
                <p>We retain service details only as needed to handle your request and maintain required business records. To request access, correction, or deletion, contact us using the details below. Some records may need to be retained where required by law.</p>
              </section>
              <section className="privacy-card">
                <h2>Website technology</h2>
                <p>The request composer keeps your selections in page memory and does not save them on this website. The website uses self-hosted fonts. Its hosting provider may process basic technical request data, such as your IP address and requested pages, to deliver and protect the site.</p>
                <p>A Google Ads tag is not loaded unless an Ads ID is configured for the site. If enabled, Google may process browsing or conversion data and use cookies or similar technologies under Google's own privacy practices. You can manage cookies through your browser settings.</p>
              </section>
            </div>

            <aside className="privacy-sidebar">
              <div className="privacy-highlight">
                <span className="contact-card-icon"><Icon name="shield" /></span>
                <h2>Your choices stay with you</h2>
                <p>Selections in the WhatsApp composer stay in your browser until you choose to open WhatsApp. This website does not save them.</p>
              </div>
              <div className="privacy-contact-card">
                <p className="eyebrow">Need help?</p>
                <h2>Privacy questions</h2>
                <p>Contact us about your information or to request an update.</p>
                {business.showEmail && <a href={`mailto:${business.email}`}>{business.email}</a>}
                <a href={business.phoneHref}>{business.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    ),
    '/terms': (
      <section className="section section-paper"><div className="wrap">
        <h1>Terms & Conditions</h1>
        <p><strong>Last updated:</strong> December 10, 2026</p>

        <h2>Business and service area</h2>
        <p>{business.name} is the registered business and customer-facing service brand, operated by {business.legalName}. We provide washing machine repair and installation services in Chennai, Tamil Nadu. Visits depend on service availability and appointment scheduling.</p>
        {business.showUdyam && <p><strong>Udyam Registration Number:</strong> {business.udyamNumber}</p>}
        {business.showUdyam && <p><strong>NIC Activity Code:</strong> {business.nicCode} — {business.nicActivity}.</p>}

        <h2>Charges and approval</h2>
        <p>Prices are not published on this website. Call <a href={business.phoneHref}>{business.phoneDisplay}</a> to ask about current inspection or service charges and request a quote. Before authorizing work, ask us to confirm the applicable charges, work to be carried out, and any parts required.</p>

        <h2>Service scope</h2>
        <p>A service visit may include assessing the machine and discussing available repair or installation options. Confirm the scope of work, applicable charges, and any required parts before work begins.</p>

        <h2>Independent provider and trademarks</h2>
        <p>{business.legalName} is an independent third-party service provider. We are not affiliated with, authorized by, or an official service center for any appliance manufacturer. Brand names identify products only; all trademarks belong to their respective owners.</p>

        <h2>Contact</h2>
        <p>For service questions, call <a href={business.phoneHref}>{business.phoneDisplay}</a>{business.showEmail && <> or email <a href={`mailto:${business.email}`}>{business.email}</a></>}.</p>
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