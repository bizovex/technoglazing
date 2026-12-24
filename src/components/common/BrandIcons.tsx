type P = { className?: string };

export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none" />
  </svg>
);

export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M3.5 20.5l1.3-4.4A8.6 8.6 0 1 1 8 19.3z" />
    <path d="M8.9 8.2c.2-.5.9-.6 1.2-.1l.7 1.3c.2.4 0 .8-.6 1.4.6 1.3 1.6 2.3 3 2.9.6-.7 1-.9 1.4-.7l1.3.7c.5.3.4.9 0 1.3-.8.9-2 .9-3.3.3a9 9 0 0 1-3.9-3.9c-.6-1.3-.5-2.4.2-3.2z" />
  </svg>
);
