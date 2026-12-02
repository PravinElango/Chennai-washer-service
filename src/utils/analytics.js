const adsId = import.meta.env.VITE_GADS_ID?.trim();
const callLabel = import.meta.env.VITE_GADS_CALL_LABEL?.trim();
const whatsappLabel = import.meta.env.VITE_GADS_WHATSAPP_LABEL?.trim();
let loadRequested = false;

export function initializeTracking() {
  if (!adsId || typeof window === 'undefined' || loadRequested) return;
  loadRequested = true;

  const load = () => {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', adsId);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(adsId)}`;
    document.head.appendChild(script);
  };

  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}

export function trackConversion(kind) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const label = kind === 'call' ? callLabel : whatsappLabel;
  if (!adsId || !label) return;
  window.gtag('event', 'conversion', {
    send_to: `${adsId}/${label}`,
    transport_type: 'beacon',
  });
}
