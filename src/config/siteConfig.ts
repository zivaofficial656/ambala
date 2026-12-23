/**
 * Central Business Configuration for Pretty Spa, Ambala, Haryana.
 *
 * IMPORTANT: Replace all placeholder values below with your verified,
 * real business details before launching in production.
 * Do NOT publish placeholder phone numbers, emails, or map URLs as live data.
 */
export interface SiteConfig {
  brandName: string;
  tagline: string;
  city: string;
  state: string;
  country: string;
  shortLocation: string;
  /** Update with your live domain (no trailing slash) */
  siteUrl: string;
  /** Display placeholder — replace with real business phone number */
  phoneDisplay: string;
  /** Digits only with country code for tel: links when configured (leave empty to show alert/guide or update) */
  phoneDial: string;
  /**
   * WhatsApp number in international format without + or spaces
   * Example for India: '919876543210'
   * Leave empty while unconfigured; UI will clearly open WhatsApp Web with message preview
   * or direct to the real chat once filled in.
   */
  whatsappNumber: string;
  whatsappLabel: string;
  emailDisplay: string;
  streetAddressDisplay: string;
  /**
   * Provide your official Google Maps embed iframe URL once location is confirmed.
   * Example: 'https://www.google.com/maps/embed?pb=...'
   */
  googleMapsEmbedUrl: string;
  /** Optional direct Google Maps link */
  googleMapsLinkUrl: string;
  /** Configurable business hours */
  hours: {
    days: string;
    time: string;
  }[];
  hoursNote: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    ogImage: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'Pretty Spa',
  tagline: 'Luxury Spa & Wellness Sanctuary',
  city: 'Ambala',
  state: 'Haryana',
  country: 'India',
  shortLocation: 'Ambala, Haryana, India',
  siteUrl: 'https://prettyspaambala.com',
  phoneDisplay: '+91 74628 65863',
  phoneDial: '+917462865863',
  whatsappNumber: '917462865863',
  whatsappLabel: 'Chat on WhatsApp',
  emailDisplay: 'bookings@prettyspaambala.com',
  streetAddressDisplay: 'Exact street address to be updated (Ambala, Haryana, India)',
  googleMapsEmbedUrl: '', // Paste your official Google Maps embed URL when location is confirmed
  googleMapsLinkUrl: '',
  hours: [
    { days: 'Monday – Friday', time: 'Hours to be updated (e.g., 10:00 AM – 8:30 PM)' },
    { days: 'Saturday – Sunday', time: 'Hours to be updated (e.g., 10:00 AM – 9:00 PM)' },
  ],
  hoursNote: 'Prior appointment recommended. Update exact operating hours in src/config/siteConfig.ts.',
  socialLinks: {
    instagram: '', // Add official Instagram profile URL
    facebook: '', // Add official Facebook page URL
    youtube: '', // Add official YouTube channel URL
  },
  seo: {
    defaultTitle: 'Pretty Spa | Luxury Spa & Wellness Centre in Ambala, Haryana',
    defaultDescription:
      'Discover Pretty Spa in Ambala, Haryana — a calm luxury spa and massage centre offering Swedish, Deep Tissue, Aromatherapy, Balinese, Thai, Couple Spa, and Full Body Relaxation treatments.',
    ogImage: '/images/prity-spa-ambala-social-preview.jpg',
  },
};

export const isConfiguredPhone = () => Boolean(siteConfig.phoneDial.trim());
export const isConfiguredWhatsApp = () => Boolean(siteConfig.whatsappNumber.replace(/\D/g, ''));
