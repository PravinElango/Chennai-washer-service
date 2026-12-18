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
            <p>{business.name} (registered enterprise: {business.registeredName}) is an independently operated home-appliance repair and maintenance service provider in {business.address.city}.</p>
          </div>

          <div className="contact-details-grid">
            <section className="contact-details-card">
              <p className="eyebrow">Business details</p>
              <h2>{business.name}</h2>
              <dl className="contact-details-list">
                <div><dt>Business name</dt><dd>{business.name}</dd></div>
                <div><dt>Registered enterprise</dt><dd>{business.registeredName}</dd></div>
                <div><dt>Business type</dt><dd>Independent washing-machine repair and maintenance service provider</dd></div>
                <div><dt>Business address</dt><dd>{business.address.full}</dd></div>
              </dl>
            </section>
            <section className="contact-note">
              <span className="contact-card-icon"><Icon name="setup" /></span>
              <h2>Washing machine service in {business.address.city}</h2>
              <p>{business.name} provides repair and installation services for {business.machineTypes.enDisplay} washing machines. Call <a href={business.phoneHref}>{business.phoneDisplay}</a> or message WhatsApp (<a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>) to confirm service availability and discuss your machine.</p>
              <p>Visits depend on the requested service and appointment schedule.</p>
            </section>
          </div>

          <div className="privacy-content about-content">
            <section className="privacy-card">
              <h2>Independent service provider</h2>
              <p>{business.name} is an independently operated home-appliance repair and maintenance service provider. We provide repair services for selected appliance brands. We are not affiliated with, sponsored by, or authorized by the respective manufacturers.</p>
              <p>All manufacturer names and trademarks belong to their respective owners and are used only to indicate compatibility and the types of machines we repair.</p>
            </section>
            <section className="privacy-card">
              <h2>Pricing and service approval</h2>
              <p>Customers can contact us by phone or WhatsApp for a service enquiry. Any applicable inspection or visit charges are communicated before the visit is scheduled.</p>
              <p>After inspecting the machine, repair estimates are communicated before work begins. Repairs proceed only after customer approval, and any applicable additional charges are explained before you agree.</p>
            </section>
            <section className="privacy-card">
              <h2>Where we serve</h2>
              <p>Our service area is {business.serviceArea}, {business.address.region}. Technician availability depends on the requested service and appointment schedule. Contact us to confirm service availability in your locality.</p>
            </section>
            <section className="privacy-card">
              <h2>Contact</h2>
              <p>Call <a href={business.phoneHref}>{business.phoneDisplay}</a>, message WhatsApp (<a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>){business.showEmail && <>, or email <a href={`mailto:${business.email}`}>{business.email}</a></>}.</p>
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
            <h1>Contact Us</h1>
            <p>Reach {business.name} ({business.registeredName}) to enquire about washing machine repair or installation in {business.address.city}.</p>
          </div>

          <div className="contact-cards">
            <a className="contact-card contact-card--link" href={business.phoneHref}>
              <span className="contact-card-icon"><Icon name="phone" /></span>
              <span className="contact-card-label">Call us</span>
              <strong>{business.phoneDisplay}</strong>
              <span className="contact-card-note">Call directly to confirm availability and discuss your machine.</span>
            </a>
            <a className="contact-card contact-card--link" href={business.whatsappHref} target="_blank" rel="noopener noreferrer">
              <span className="contact-card-icon"><Icon name="message" /></span>
              <span className="contact-card-label">WhatsApp (separate channel)</span>
              <strong>{business.whatsappDisplay}</strong>
              <span className="contact-card-note">Message us on WhatsApp to share machine details and check availability.</span>
            </a>
            {business.showEmail && (
              <a className="contact-card contact-card--link" href={`mailto:${business.email}`}>
                <span className="contact-card-icon"><Icon name="message" /></span>
                <span className="contact-card-label">Email</span>
                <strong>{business.email}</strong>
                <span className="contact-card-note">Send us your service or support enquiry.</span>
              </a>
            )}
          </div>

          <div className="contact-details-grid">
            <section className="contact-details-card">
              <p className="eyebrow">Business details</p>
              <h2>{business.name}</h2>
              <dl className="contact-details-list">
                <div><dt>Business name</dt><dd>{business.name}</dd></div>
                <div><dt>Registered enterprise</dt><dd>{business.registeredName}</dd></div>
                <div><dt>Service area</dt><dd>{business.serviceArea}, {business.address.region}</dd></div>
                <div><dt>Business address</dt><dd>{business.address.full}</dd></div>
              </dl>
            </section>
            <section className="contact-note">
              <span className="contact-card-icon"><Icon name="message" /></span>
              <h2>Before arranging a visit</h2>
              <p>Contact us by phone ({business.phoneDisplay}) or WhatsApp ({business.whatsappDisplay}) to confirm service availability and ask about any applicable visit or inspection charges before scheduling.</p>
              <p>Repair estimates are communicated before work begins, and repairs proceed only after your approval. This website does not confirm appointments automatically online.</p>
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
            <p>This policy describes how {business.name} (registered enterprise: {business.registeredName}) handles information you share when you contact us about washing machine service.</p>
            <span className="legal-updated">Last updated: December 18, 2026</span>
          </div>

          <div className="privacy-layout">
            <div className="privacy-content">
              <section className="privacy-card">
                <h2>Information you provide</h2>
                <p>This website does not submit or store booking details. Its WhatsApp request composer prepares a message in your browser; you choose whether to open WhatsApp ({business.whatsappDisplay}) and send it. When you call ({business.phoneDisplay}), email, or message us, you may choose to share your name, contact details, service address, appliance information, and a description of the issue.</p>
              </section>
              <section className="privacy-card">
                <h2>How we use information</h2>
                <p>We use information you provide to respond to your enquiry, communicate inspection or service charges, confirm visit availability, carry out approved service work, and handle support or refund/warranty requests.</p>
              </section>
              <section className="privacy-card">
                <h2>Access and sharing</h2>
                <p>Information is available to the team handling your service request. We do not sell your contact details. WhatsApp processes messages under its own terms and privacy practices. We may disclose information when required by law.</p>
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
                <p>Contact {business.name} about your information or to request an update.</p>
                {business.showEmail && <a href={`mailto:${business.email}`}>{business.email}</a>}
                <a href={business.phoneHref}>Call: {business.phoneDisplay}</a>
                <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp: {business.whatsappDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    ),
    '/terms': (
      <section className="section section-paper legal-page legal-page--terms">
        <div className="wrap">
          <div className="legal-page-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />Service terms</p>
            <h1>Terms &amp; Conditions</h1>
            <p>Terms governing service enquiries and washing machine repair or installation provided by {business.name}.</p>
            <span className="legal-updated">Last updated: December 18, 2026</span>
          </div>

          <div className="privacy-content about-content">
            <section className="privacy-card">
              <h2>Business and service area</h2>
              <p>{business.name} (registered enterprise: {business.registeredName}) is an independently operated washing-machine repair and maintenance service provider in {business.address.city}, {business.address.region}. Service visits depend on technician availability and appointment scheduling.</p>
            </section>
            <section className="privacy-card">
              <h2>Pricing, estimates, and approval</h2>
              <p>Customers may contact us by phone (<a href={business.phoneHref}>{business.phoneDisplay}</a>) or WhatsApp (<a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>) for a service enquiry. Any applicable visit or inspection charges are communicated before the visit is confirmed.</p>
              <p>After inspecting the appliance, repair estimates are communicated before work begins. Repairs proceed only after customer approval, and any applicable additional charges are explained before you agree.</p>
            </section>
            <section className="privacy-card">
              <h2>Service scope</h2>
              <p>A service visit may include inspecting the machine, diagnosing the reported issue, and discussing repair or installation options. Confirm the scope of work, applicable charges, and any required spare parts before work begins.</p>
            </section>
            <section className="privacy-card">
              <h2>Independent provider and trademarks</h2>
              <p>{business.name} is an independently operated home-appliance repair and maintenance service provider. We provide repair services for selected appliance brands and are not affiliated with, sponsored by, or authorized by any appliance manufacturer. All manufacturer names and trademarks belong to their respective owners.</p>
            </section>
            <section className="privacy-card">
              <h2>Contact</h2>
              <p>For service questions, call <a href={business.phoneHref}>{business.phoneDisplay}</a>, message WhatsApp (<a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>){business.showEmail && <>, or email <a href={`mailto:${business.email}`}>{business.email}</a></>}.</p>
            </section>
          </div>
        </div>
      </section>
    ),
    '/refund-policy': (
      <section className="section section-paper legal-page legal-page--refund">
        <div className="wrap">
          <div className="legal-page-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />Cancellations &amp; refunds</p>
            <h1>Cancellation &amp; Refund Policy</h1>
            <p>How {business.name} ({business.registeredName}) handles appointment cancellations, visit charges, and refund requests.</p>
            <span className="legal-updated">Last updated: December 18, 2026</span>
          </div>

          <div className="privacy-content about-content">
            <section className="privacy-card">
              <h2>Requesting a cancellation</h2>
              <p>You can request to cancel or reschedule a service visit by calling <a href={business.phoneHref}>{business.phoneDisplay}</a>, messaging WhatsApp (<a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>){business.showEmail && <>, or emailing <a href={`mailto:${business.email}`}>{business.email}</a></>}.</p>
            </section>
            <section className="privacy-card">
              <h2>When cancellation is accepted</h2>
              <p>Cancellations are accepted before a technician is dispatched or before repair work begins. Applicable cancellation terms are communicated and agreed upon before confirming a service visit or payment.</p>
            </section>
            <section className="privacy-card">
              <h2>Visit and inspection charges</h2>
              <p>Any applicable visit or inspection charge is communicated before the visit is scheduled. Whether a visit or inspection charge is refundable or remains applicable after a technician has visited is explained and agreed upon before you confirm the visit.</p>
            </section>
            <section className="privacy-card">
              <h2>Payments already received</h2>
              <p>If an advance payment has been received and you cancel before dispatch or before work begins, or if an approved refund is due, the applicable refund terms will be communicated and agreed upon before payment or service confirmation.</p>
            </section>
            <section className="privacy-card">
              <h2>When service cannot be provided</h2>
              <p>If {business.name} cannot provide the agreed service after a booking or payment has been confirmed (for example, due to unavailability or an unserviceable fault), we will inform you promptly and handle any applicable refund according to the terms communicated before confirmation.</p>
            </section>
            <section className="privacy-card">
              <h2>Contact for refund requests</h2>
              <p>To request a cancellation or refund, contact us with your booking details by phone at <a href={business.phoneHref}>{business.phoneDisplay}</a>, on WhatsApp at <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>{business.showEmail && <>, or by email at <a href={`mailto:${business.email}`}>{business.email}</a></>}.</p>
            </section>
          </div>
        </div>
      </section>
    ),
    '/warranty-policy': (
      <section className="section section-paper legal-page legal-page--warranty">
        <div className="wrap">
          <div className="legal-page-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />Service warranty</p>
            <h1>Service &amp; Spare-Parts Warranty Policy</h1>
            <p>Information about repair warranty terms, exclusions, and manufacturer warranty separation for {business.name} ({business.registeredName}).</p>
            <span className="legal-updated">Last updated: December 18, 2026</span>
          </div>

          <div className="privacy-content about-content">
            <section className="privacy-card">
              <h2>Service warranty availability</h2>
              <p>Whether a repair or replacement spare part carries a service warranty depends on the specific repair performed and the parts used. Any applicable warranty coverage and duration are communicated and confirmed with you before work begins.</p>
            </section>
            <section className="privacy-card">
              <h2>How warranty applies to completed work</h2>
              <p>Where a service warranty is provided, it applies only to the specific repair work completed or spare part supplied by {business.name} as confirmed at the time of service. It does not cover unrelated components or new faults.</p>
            </section>
            <section className="privacy-card">
              <h2>Exclusions</h2>
              <p>Service warranty does not apply to damage caused by misuse, physical impact, water or pest damage, voltage fluctuations, improper electrical or plumbing supply, or repairs and tampering carried out by third parties after our visit.</p>
            </section>
            <section className="privacy-card">
              <h2>Manufacturer warranties are separate</h2>
              <p>{business.name} is an independently operated repair and maintenance service provider. Manufacturer product warranties are separate from our independent repair service, and our work is not affiliated with or covered by any appliance manufacturer.</p>
            </section>
            <section className="privacy-card">
              <h2>Requesting warranty assistance</h2>
              <p>If an issue recurs on a covered repair, contact us by phone at <a href={business.phoneHref}>{business.phoneDisplay}</a>, on WhatsApp at <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a>{business.showEmail && <>, or by email at <a href={`mailto:${business.email}`}>{business.email}</a></>} with your service details so we can review and assist.</p>
            </section>
          </div>
        </div>
      </section>
    ),
  };
  return pages[route] || null;
}
