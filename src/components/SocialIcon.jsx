export function SocialIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon points="10 9 15.5 12 10 15 10 9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'behance':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M9.6 11.4c.8-.4 1.3-1.1 1.3-2 0-1.9-1.4-2.9-3.6-2.9H2v11h5.6c2.4 0 4-1.2 4-3.3 0-1.4-.7-2.4-2-2.8zM4.4 8.5h2.6c1 0 1.6.4 1.6 1.2s-.6 1.2-1.6 1.2H4.4V8.5zm3 7H4.4v-2.7h3c1.1 0 1.8.5 1.8 1.4s-.7 1.3-1.8 1.3zm7.5-7.8h4.5v1.3h-4.5V7.7zm2.3 2.1c-2.6 0-4.4 1.9-4.4 4.5s1.8 4.4 4.5 4.4c1.9 0 3.4-.9 4-2.5h-2c-.3.6-.9.9-1.9.9-1.3 0-2.2-.7-2.4-2h6.6c.1-.4.1-.7.1-1.1 0-2.5-1.7-4.2-4.5-4.2zm-2.2 3.4c.2-1.1 1-1.8 2.2-1.8 1.1 0 1.9.7 2.1 1.8H15z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    default:
      return null;
  }
}
