/**
 * Centralized Site Configuration — Mirai Creative Agency
 * ---------------------------------------------------------------------------
 * Update business contact details, local SEO fields, social URLs,
 * WhatsApp settings, loader mode, and contact form endpoint in this single file.
 *
 * IMPORTANT: Empty strings ('') are intentionally left unconfigured so the
 * site never exposes fabricated addresses, phone numbers, or social profiles.
 */

export const siteConfig = {
  brand: {
    name: 'MIRAI',
    legalName: 'Mirai Creative Agency',
    logos: {
      white: '/assets/logos/mirai-logo-white.png',
      dark: '/assets/logos/mirai-logo.png',
      icon: '/assets/logos/mirai-icon.png',
    },
    heroHeadline: 'Make noise. Make meaning. Make it Mirai.',
    heroSubheadline: 'We turn polite businesses into brands people secretly stalk.',
    heroSeoStatement:
      'Branding, digital marketing, and creative firepower — all under one roof.',
    footerStatement:
      'We make brands impossible to scroll past, forget, or ignore.',
  },

  /**
   * Canonical production domain (no trailing slash).
   * Update before deploying to Google Search Console & generating sitemaps.
   */
  siteUrl: 'https://mirai.example',
  ogImage: '/assets/images/hero-editorial.jpg',

  /**
   * Local SEO & Business NAP (Name, Address, Phone)
   * Leave empty until finalized; when populated, page titles, local SEO copy,
   * and Schema.org LocalBusiness JSON-LD update automatically.
   */
  location: {
    city: '', // e.g. 'Hyderabad'
    state: '', // e.g. 'Telangana'
    country: 'India',
    address: '', // e.g. 'Plot 42, Jubilee Hills, Hyderabad 500033'
    serviceAreas: [], // e.g. ['Hyderabad', 'Bengaluru', 'Pan-India']
  },

  /**
   * Direct Contact & Form Integration
   */
  contact: {
    email: '', // e.g. 'hello@mirai.agency'
    phoneDisplay: '', // e.g. '+91 62816 27133'
    whatsapp: {
      /** Digits only with country code. Configured for 6281627133 (+91). */
      number: '916281627133',
      message:
        "Hi Mirai! I've got a brand crush and want to discuss a project.",
    },
    /**
     * Contact form submission endpoint (POST JSON).
     * Supports Formspree (https://formspree.io/f/your-id), Web3Forms, or a custom API route.
     * When empty, client-side validation runs and clearly displays setup guidance
     * instead of faking a successful backend delivery.
     */
    formEndpoint: '',
  },

  /**
   * Social Media Profiles
   * Any empty string ('') is automatically hidden from the UI and Schema.org sameAs.
   */
  socials: {
    instagram: '',
    linkedin: '',
    facebook: '',
    behance: '',
    youtube: '',
  },

  /**
   * Initial Website Loader Configuration
   * mode:
   *  - 'monogram' : Default Mirai vector mark animation
   *  - 'custom'   : Renders `customAsset` image/SVG centered on dark canvas
   *  - 'none'     : Disables the loader completely
   */
  loader: {
    mode: 'monogram',
    customAsset: '/assets/logos/mirai-icon.png',
    customAlt: 'Mirai brand mark',
    minDurationMs: 1150,
    maxDurationMs: 2100,
    showOncePerSession: true,
  },
};

/**
 * Helper: Returns active social links configured in siteConfig.socials
 */
export function getConfiguredSocials() {
  const labels = {
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    facebook: 'Facebook',
    behance: 'Behance',
    youtube: 'YouTube',
  };

  return Object.entries(siteConfig.socials)
    .filter(([, url]) => typeof url === 'string' && url.trim().length > 0)
    .map(([key, url]) => ({
      key,
      label: labels[key] || key,
      url: url.trim(),
    }));
}

/**
 * Helper: Returns the 4 reference UI social slots (Instagram, LinkedIn, YouTube, Facebook)
 * paired with configured URLs when provided in siteConfig.socials.
 */
export function getReferenceSocials() {
  const order = [
    { key: 'instagram', label: 'Instagram' },
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'youtube', label: 'YouTube' },
    { key: 'facebook', label: 'Facebook' },
  ];

  return order.map(({ key, label }) => {
    const raw = siteConfig.socials[key];
    const url = typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
    return { key, label, url };
  });
}

/**
 * Helper: Builds a valid WhatsApp wa.me URL when a number is configured
 */
export function getWhatsAppUrl(customMessage) {
  const raw = (siteConfig.contact.whatsapp.number || '').replace(/\D/g, '');
  if (!raw) return null;
  const text = encodeURIComponent(
    customMessage !== undefined ? customMessage : siteConfig.contact.whatsapp.message || ''
  );
  return `https://wa.me/${raw}${text ? `?text=${text}` : ''}`;
}

/**
 * Helper: Formats contact enquiry fields into a clean WhatsApp message URL
 */
export function buildWhatsAppEnquiryUrl({ name, email, phone, service, description }) {
  const message = [
    'Hi Mirai! New project enquiry from the website:',
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Service: ${service.trim()}`,
    `Project Brief: ${description.trim()}`,
  ].join('\n');

  return getWhatsAppUrl(message);
}

/**
 * Helper: Returns formatted " in [CITY]" suffix only when city is configured
 */
export function getCitySuffix() {
  const city = (siteConfig.location.city || '').trim();
  return city ? ` in ${city}` : '';
}
