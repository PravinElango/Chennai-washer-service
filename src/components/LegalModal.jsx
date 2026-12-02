import { useCallback, useRef } from 'react';
import { business } from '../config/business.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useFocusTrap } from '../hooks/useFocusTrap.js';
import Icon from './Icon.jsx';

export default function LegalModal({ kind, onClose }) {
  const { t, format } = useLanguage();
  const modalRef = useRef(null);
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(true, modalRef, close);

  // TODO: client/legal review
  const privacy = kind === 'privacy';
  const title = privacy ? t.legal.privacyTitle : t.legal.termsTitle;
  const body = privacy
    ? format(t.legal.privacy, { address: business.address.full })
    : format(t.legal.terms, { name: business.name });

  return (
    <div className="modal-backdrop">
      <section className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-modal-title" ref={modalRef} tabIndex="-1">
        <button className="modal-close" type="button" onClick={close} aria-label={t.legal.close}><span aria-hidden="true">×</span></button>
        <span className="modal-icon"><Icon name="check" /></span>
        <h2 id="legal-modal-title">{title}</h2>
        <p>{body}</p>
        <button className="button button--call modal-done" type="button" onClick={close}>{t.legal.close}</button>
      </section>
    </div>
  );
}
