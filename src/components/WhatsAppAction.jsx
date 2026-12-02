import { useContext } from 'react';
import { business } from '../config/business.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { WhatsAppComposerContext } from '../context/WhatsAppComposerContext.jsx';

export default function WhatsAppAction({ children, className, problem, ariaLabel }) {
  const { t, format } = useLanguage();
  const openComposer = useContext(WhatsAppComposerContext);
  const label = ariaLabel || format(t.accessibility.whatsappBusiness, { name: business.name });

  return (
    <button
      className={className}
      type="button"
      aria-label={label}
      onClick={() => openComposer({ problem })}
    >
      {children}
    </button>
  );
}
