/**
 * Single source of truth for company and contact details.
 * Every page, form, header and footer reads from here.
 */
export const site = {
  name: 'Techno Glazing Ltd',
  // Phone numbers, email and Instagram are taken from the company's own Instagram posts.
  // CONFIRM WITH CLIENT before launch.
  phones: [
    { display: '+44 7586 332436', href: 'tel:+447586332436' },
    { display: '+44 7990 260995', href: 'tel:+447990260995' },
  ],
  email: 'technoglazinguk@gmail.com',
  // CONFIRM WITH CLIENT: assumes the first number is the WhatsApp number.
  whatsapp: { display: '+44 7586 332436', href: 'https://wa.me/447586332436' },
  instagram: { handle: '@techno_glazing', href: 'https://www.instagram.com/techno_glazing/' },
  area: 'Serving homes across the United Kingdom',
  /** Set `lines` once the client supplies an address. */
  address: { isPlaceholder: true, lines: ['Business address to be confirmed'] },
  /** Paste a Google Maps embed URL here to replace the map placeholder. */
  mapEmbedUrl: '',
  description: 'Glazing, bespoke interiors and construction for homes across the United Kingdom.',
} as const;
