const paths = {
  repair: <><path d="m14.7 6.3 3 3"/><path d="M4 20 14.8 9.2"/><path d="M13 4.2a5 5 0 0 0 6.8 6.8l-3-3 2.2-2.2 3 3A5 5 0 0 0 15.2 2z"/><path d="m3 17 4 4"/></>,
  setup: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="13" r="5"/><path d="M7 6h.01M11 6h.01M15 6h.01"/></>,
  spin: <><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 8.2 5.3M12 12l6.5-6.5M12 12l-2 7.5"/></>,
  drop: <><path d="M12 2.8S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.8 12 2.8Z"/><path d="M9 15.2a3.2 3.2 0 0 0 3.2 3.2"/></>,
  power: <><path d="M12 2v10"/><path d="M6.4 5.4a8 8 0 1 0 11.2 0"/></>,
  sound: <><path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a9 9 0 0 1 0 11"/></>,
  panel: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h4M7 12h2M15 9h2v6h-2z"/></>,
  door: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M13 12h.01"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  brands: <><path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5M3 15.5 12 20l9-4.5"/></>,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  shield: <><path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z"/><path d="m9.5 12 1.8 1.8 3.5-3.6"/></>,
  sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
  chat: <><path d="M20 11.5a8 8 0 0 1-8.5 8 8.8 8.8 0 0 1-4-.9L3 20l1.4-4.2a8 8 0 1 1 15.6-4.3Z"/><path d="M8 11h8M8 14h5"/></>,
};

export default function Icon({ name, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name] || paths.sparkle}
    </svg>
  );
}
