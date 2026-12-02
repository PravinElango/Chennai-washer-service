import { useCallback, useEffect, useRef, useState } from 'react';
import { business } from '../../config/business.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';
import { buildWhatsAppLink } from '../../utils/links.js';
import { trackConversion } from '../../utils/analytics.js';
import LanguageToggle from '../LanguageToggle.jsx';
import Icon from '../Icon.jsx';

export default function Chatbot({ onClose }) {
  const { t, format } = useLanguage();
  const reducedMotion = useReducedMotion();
  const panelRef = useRef(null);
  const timerRef = useRef(null);
  const [asked, setAsked] = useState([]);
  const [answered, setAnswered] = useState(0);
  const [typing, setTyping] = useState(false);
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(true, panelRef, close);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const questions = t.chatbot.questions;
  const ask = (questionIndex) => {
    if (typing) return;
    const next = [...asked, questionIndex];
    setAsked(next);
    const nextAnswered = next.length;
    if (reducedMotion) {
      setAnswered(nextAnswered);
      return;
    }
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setAnswered(nextAnswered);
      setTyping(false);
    }, 400);
  };

  const whatsappHref = buildWhatsAppLink(format(t.whatsappMessage, {
    brand: '__', problem: '__', area: '__', city: business.address.city,
  }));

  return (
    <section className="chat-panel" id="faq-chat-panel" role="dialog" aria-modal="true" aria-labelledby="chat-title" ref={panelRef} tabIndex="-1">
      <div className="chat-header">
        <div className="chat-heading">
          <span className="chat-avatar"><Icon name="message" /></span>
          <div><p>{business.name}</p><h2 id="chat-title">{t.chatbot.title}</h2></div>
        </div>
        <div className="chat-tools">
          <span className="sr-only">{t.chatbot.panelLanguage}</span>
          <LanguageToggle compact />
          <button type="button" className="chat-close" aria-label={t.chatbot.close} onClick={close}><span aria-hidden="true">×</span></button>
        </div>
      </div>
      <div className="chat-content">
        <div className="chat-log" role="log" aria-live="polite" aria-relevant="additions text" aria-label={t.chatbot.logLabel}>
          <p className="chat-bubble chat-bubble--bot">{format(t.chatbot.greeting, { name: business.name })}</p>
          {asked.map((questionIndex, index) => (
            <div className="chat-exchange" key={`${questionIndex}-${index}`}>
              <p className="chat-bubble chat-bubble--user">{format(questions[questionIndex].q)}</p>
              {index < answered && <p className="chat-bubble chat-bubble--bot">{format(questions[questionIndex].a, { phone: business.phoneDisplay, name: business.name })}</p>}
            </div>
          ))}
          {typing && <p className="chat-bubble chat-bubble--bot chat-typing"><span /><span /><span /><span className="sr-only">{t.chatbot.typing}</span></p>}
        </div>
        <div className="chat-questions" aria-label={asked.length ? t.chatbot.askAnother : t.chatbot.title}>
          {asked.length > 0 && <p className="chat-questions-label">{t.chatbot.askAnother}</p>}
          {questions.map((question, index) => (
            <button className="chat-question" type="button" key={question.q} onClick={() => ask(index)} disabled={typing}>
              {format(question.q)}<Icon name="arrow" />
            </button>
          ))}
        </div>
        {answered > 0 && (
          <div className="chat-actions">
            <a href={business.phoneHref} className="button button--call" aria-label={format(t.accessibility.callBusiness, { name: business.name })} onClick={() => trackConversion('call')}>
              <Icon name="arrow" />{t.callShort}
            </a>
            <a href={whatsappHref} className="button button--whatsapp" target="_blank" rel="noopener noreferrer" aria-label={format(t.accessibility.whatsappBusiness, { name: business.name })} onClick={() => trackConversion('whatsapp')}>
              <Icon name="message" />{t.whatsappShort}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
