import { business } from '../config/business.js';

export default function Logo() {
  return (
    <a className="brand-lockup" href="#top" aria-label={business.name}>
      <svg className="brand-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
        <rect x="4" y="4" width="40" height="40" rx="13" fill="#D5EEEC" />
        <rect x="12" y="10" width="24" height="28" rx="5" fill="#FBFAF7" stroke="#0F5C63" strokeWidth="1.8" />
        <circle cx="24" cy="25" r="8" fill="#EAF6F5" stroke="#0F5C63" strokeWidth="1.8" />
        <path d="M19.7 26.5c1.3-3.7 7.5-5 9.4-1.4 1 1.8-.4 4.5-2.6 5.2-2.6.9-5.4-.5-6.8-3.8Z" fill="#1A8A8F" opacity=".68" />
        <circle cx="17" cy="14.5" r="1" fill="#C93F12" />
        <path d="m30.5 13.5 3 3m-4.8-2.8a4.1 4.1 0 0 0 5.6 5.5l-2.3-2.3 1.7-1.7 2.3 2.3a4.1 4.1 0 0 0-5.5-5.6Z" fill="#C93F12" stroke="#C93F12" strokeLinejoin="round" strokeWidth="1.1" />
      </svg>
      <span className="brand-copy">
        <span className="brand-name">{business.name}</span>
        <span className="brand-tagline">{business.tagline}</span>
      </span>
    </a>
  );
}
