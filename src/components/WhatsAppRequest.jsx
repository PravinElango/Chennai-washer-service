import { useMemo, useRef, useState } from 'react';
import { brands } from '../config/brands.js';
import { business } from '../config/business.js';
import { useFocusTrap } from '../hooks/useFocusTrap.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { buildWhatsAppLink } from '../utils/links.js';
import { trackConversion } from '../utils/analytics.js';

export default function WhatsAppRequest({ initialProblem, initialArea, onClose }) {
  const { t, format } = useLanguage();
  const dialogRef = useRef(null);
  const [service, setService] = useState('repair');
  const [brand, setBrand] = useState('');
  const [otherBrand, setOtherBrand] = useState('');
  const [problem, setProblem] = useState(initialProblem || '');
  const [area, setArea] = useState(initialArea || '');
  useFocusTrap(true, dialogRef, onClose);

  const message = useMemo(() => {
    const lines = [
      t.whatsappComposer.messageGreeting,
      `${t.whatsappComposer.messageService}: ${t.whatsappComposer.services[service]}`,
    ];
    const brandName = brand === 'other' ? otherBrand.trim() : brand;
    if (brandName) lines.push(`${t.whatsappComposer.messageBrand}: ${brandName}`);
    if (problem) lines.push(`${t.whatsappComposer.messageIssue}: ${problem}`);
    if (area.trim()) lines.push(`${t.whatsappComposer.messageArea}: ${area.trim()}`);
    lines.push(t.whatsappComposer.messageClosing);
    return lines.join('\n');
  }, [area, brand, otherBrand, problem, service, t.whatsappComposer]);
  const whatsappHref = useMemo(() => buildWhatsAppLink(message), [message]);

  return (
    <div className="whatsapp-request-backdrop">
      <section
        className="whatsapp-request"
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-request-title"
        aria-describedby="whatsapp-request-note"
        ref={dialogRef}
        tabIndex="-1"
      >
        <div className="whatsapp-request-header">
          <div>
            <p className="eyebrow">{format(t.whatsappComposer.eyebrow)}</p>
            <h2 id="whatsapp-request-title">{t.whatsappComposer.title}</h2>
          </div>
          <button className="request-close" type="button" onClick={onClose} aria-label={t.whatsappComposer.close}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className="whatsapp-request-intro">{format(t.whatsappComposer.intro)}</p>

        <div className="request-fields">
          <label className="request-field">
            <span>{t.whatsappComposer.serviceLabel}</span>
            <select value={service} onChange={(event) => setService(event.target.value)}>
              <option value="repair">{t.whatsappComposer.services.repair}</option>
              <option value="installation">{t.whatsappComposer.services.installation}</option>
              <option value="unsure">{t.whatsappComposer.services.unsure}</option>
            </select>
          </label>

          <label className="request-field">
            <span>{t.whatsappComposer.brandLabel}</span>
            <select value={brand} onChange={(event) => setBrand(event.target.value)}>
              <option value="">{t.whatsappComposer.brandPlaceholder}</option>
              {brands.map((name) => <option value={name} key={name}>{name}</option>)}
              <option value="other">{t.whatsappComposer.otherBrand}</option>
            </select>
          </label>

          {brand === 'other' && (
            <label className="request-field">
              <span>{t.whatsappComposer.otherBrandLabel}</span>
              <input
                type="text"
                value={otherBrand}
                onChange={(event) => setOtherBrand(event.target.value)}
                maxLength={40}
                autoComplete="off"
              />
            </label>
          )}

          <label className="request-field">
            <span>{t.whatsappComposer.issueLabel}</span>
            <select value={problem} onChange={(event) => setProblem(event.target.value)}>
              <option value="">{t.whatsappComposer.issuePlaceholder}</option>
              {t.symptoms.items.map((symptom) => <option value={symptom} key={symptom}>{symptom}</option>)}
            </select>
          </label>

          <label className="request-field">
            <span>{t.whatsappComposer.areaLabel}</span>
            <input
              type="text"
              value={area}
              onChange={(event) => setArea(event.target.value)}
              placeholder={t.whatsappComposer.areaPlaceholder}
              maxLength={60}
              autoComplete="off"
            />
          </label>
        </div>

        <div className="whatsapp-message-preview" aria-live="polite">
          <span>{t.whatsappComposer.previewLabel}</span>
          <p>{message}</p>
        </div>
        <p className="whatsapp-request-note" id="whatsapp-request-note">{format(t.whatsappComposer.privacyNote)}</p>
        <div className="whatsapp-request-actions">
          <a
            className="button button--whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion('whatsapp')}
          >
            {format(t.whatsappComposer.continue)}
          </a>
          <button className="request-cancel" type="button" onClick={onClose}>{t.whatsappComposer.close}</button>
        </div>
      </section>
    </div>
  );
}
