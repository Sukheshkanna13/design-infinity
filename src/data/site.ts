import { PROJECTS } from './projects';
import { CLIENTS } from './clients';

export const SITE = {
  name: 'Design Infinity',
  description: 'Architecture and interior design studio in Chennai. Villas, apartments, restaurants, offices, spas and hospitals, designed and built since 2014.',
  address: '18, 2A, Quanta Trinity, West Road, CIT Nagar West, Chennai 600035',
  phone: '+91 98843 44501',
  phoneHref: 'tel:+919884344501',
  email: 'info@designinfinity.co.in',
  whatsapp: 'https://wa.me/919884344501',
  whatsappDefaultUrl: 'https://wa.me/919884344501?text=Hello%20Design%20Infinity%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.',
  google: 'https://www.google.com/search?q=Design+Infinity+Chennai',
  rating: 4.9,
  reviewCount: 137,
  // Name from the studio's own film credits. TODO: portrait (public/studio/founder.jpg)
  founder: { name: 'Ar. Sivaraman Arunachalam', role: 'Founder & principal architect', photo: undefined as string | undefined },
  quote: 'Every material, colour and finish is researched together, so the space reflects the people who live in it.',
  stats: [
    { label: 'Years in practice', value: 12 },
    { label: 'Featured projects', value: PROJECTS.length, note: 'Villas to hospitals' },
    { label: 'Google rating', value: 4.9, decimals: 1, note: '137 reviews' },
    { label: 'Brands served', value: CLIENTS.length, note: 'Chennai, Hosur, Pondicherry' },
  ],
};

/** `image` = project slug whose cover previews in the menu. */
export const NAV = [
  { href: '/', label: 'Home', image: 'abid-junaid-villa' },
  { href: '/work', label: 'Work', image: 'imagnum-corporate-office' },
  { href: '/services', label: 'Services', image: 'sathish-villa' },
  { href: '/journal', label: 'Journal', image: 'the-chocolate-room' },
  { href: '/contact', label: 'Contact', image: 'nishanth-villa' },
];

export const PROJECT_TYPES_FOR_FORM = ['Apartment', 'Independent home', 'Villa', 'Commercial'] as const;
