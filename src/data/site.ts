export const SITE = {
  name: 'Design Infinity',
  description: 'Interior studio in Chennai. Homes, villas, restaurants and showrooms, designed and built since 2014.',
  address: '18, 2A, Quanta Trinity, West Road, CIT Nagar West, Chennai 600035',
  phone: '+91 98843 44501',
  phoneHref: 'tel:+919884344501',
  email: 'info@designinfinity.co.in',
  whatsapp: 'https://wa.me/919884344501',
  whatsappDefaultUrl: 'https://wa.me/919884344501?text=Hello%20Design%20Infinity%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.',
  google: 'https://www.google.com/search?q=Design+Infinity+Chennai',
  rating: 4.9,
  reviewCount: 137,
  // TODO: real founder name + portrait (public/studio/founder.jpg)
  founder: { name: 'Founder name', role: 'Founder & principal designer', photo: undefined as string | undefined },
  quote: 'Every material, colour and finish is researched together, so the space reflects the people who live in it.',
  stats: [
    { label: 'Years in practice', value: 12 },
    { label: 'Featured interiors', value: 22 },
    { label: 'Google rating', value: 4.9, decimals: 1, note: '137 reviews' },
    { label: 'Cities', value: 4, note: 'Chennai, Bangalore, Erode, Yercaud' },
  ],
};

/** `image` = project slug whose cover previews in the menu. */
export const NAV = [
  { href: '/', label: 'Home', image: 'kkr-farm-master-villa' },
  { href: '/work', label: 'Work', image: 'pradati-residence' },
  { href: '/services', label: 'Services', image: 'vibhaa-fashions' },
  { href: '/journal', label: 'Journal', image: 'kaayal-fashions' },
  { href: '/contact', label: 'Contact', image: 'dr-sudhirs-residence' },
];

export const PROJECT_TYPES_FOR_FORM = ['Apartment', 'Independent home', 'Villa', 'Commercial'] as const;
