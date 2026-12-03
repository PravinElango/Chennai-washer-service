import { useCallback, useEffect, useRef, useState } from 'react';
import { business } from '../../config/business.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';
import { trackConversion } from '../../utils/analytics.js';
import LanguageToggle from '../LanguageToggle.jsx';
import Icon from '../Icon.jsx';
import WhatsAppAction from '../WhatsAppAction.jsx';

export default function Chatbot({ onClose }) {
  const { t, format } = useLanguage();
  const reducedMotion = useReducedMotion();
  const panelRef = useRef(null);
  const timerRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [typingIndex, setTypingIndex] = useState(null);
  const [panelPos, setPanelPos] = useState(null);
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(true, panelRef, close);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const resetPanelPos = useCallback((event) => {
    if (event.target.closest('button')) return;
    setPanelPos(null);
  }, []);

  const handleHeaderPointerDown = useCallback((event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    if (event.target.closest('button')) return;
    const panel = panelRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const originX = rect.left;
    const originY = rect.top;
    let latestPos = null;

    const onMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const maxX = Math.max(8, window.innerWidth - rect.width - 8);
      const maxY = Math.max(8, window.innerHeight - rect.height - 8);
      latestPos = {
        x: Math.min(Math.max(8, originX + dx), maxX),
        y: Math.min(Math.max(8, originY + dy), maxY),
      };
      setPanelPos(latestPos);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }, []);

  const questions = t.chatbot.questions;
  const ask = (questionIndex) => {
    window.clearTimeout(timerRef.current);
    if (openIndex === questionIndex && typingIndex === null) {
      setOpenIndex(null);
      return;
    }
    setOpenIndex(questionIndex);
    if (reducedMotion) {
      setTypingIndex(null);
      return;
    }
    setTypingIndex(questionIndex);
    timerRef.current = window.setTimeout(() => {
      setTypingIndex(null);
    }, 260);
  };

  return (
    <section
      className="chat-panel"
      id="faq-chat-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-title"
      ref={panelRef}
      tabIndex="-1"
      style={panelPos ? { left: `${panelPos.x}px`, top: `${panelPos.y}px`, right: 'auto', bottom: 'auto' } : undefined}
    >
      <div className="chat-header" onPointerDown={handleHeaderPointerDown} onDoubleClick={resetPanelPos}>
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
        </div>
        <div className="chat-questions" aria-label={t.chatbot.title}>
          {questions.map((question, index) => {
            const isOpen = openIndex === index;
            const isTyping = typingIndex === index;
            return (
              <div className={`chat-qa-item${isOpen ? ' chat-qa-item--open' : ''}`} key={index}>
                <button
                  className="chat-question"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => ask(index)}
                >
                  <span>{format(question.q)}</span>
                  <Icon name="arrow" />
                </button>
                {isOpen && (
                  <div className="chat-qa-answer">
                    {isTyping ? (
                      <p className="chat-bubble chat-bubble--bot chat-typing"><span /><span /><span /><span className="sr-only">{t.chatbot.typing}</span></p>
                    ) : (
                      <p className="chat-bubble chat-bubble--bot">{format(question.a, { phone: business.phoneDisplay, name: business.name })}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="chat-actions">
          <a href={business.phoneHref} className="button button--call" aria-label={format(t.accessibility.callBusiness, { name: business.name })} onClick={() => trackConversion('call')}>
            <Icon name="phone" />{t.callShort}
          </a>
          <WhatsAppAction className="button button--whatsapp" ariaLabel={format(t.accessibility.whatsappBusiness, { name: business.name })}>
            <Icon name="message" />{t.whatsappShort}
          </WhatsAppAction>
        </div>
      </div>
    </section>
  );
}
