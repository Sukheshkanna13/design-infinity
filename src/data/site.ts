export type StatItem = {
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  note?: string;
};

export type OpenRole = {
  id: string;
  title: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
};

export const SITE = {
  name: 'Design Infinity',
  description: 'Architecture and interior design studio in Chennai delivering 150+ residences, villas, hospitality venues, offices, spas and clinics across South India since 2014.',
  address: '18, 2A, Quanta Trinity, West Road, CIT Nagar West, Chennai 600035',
  phone: '+91 98843 44501',
  phoneHref: 'tel:+919884344501',
  email: 'info@designinfinity.co.in',
  whatsapp: 'https://wa.me/919884344501',
  whatsappDefaultUrl: 'https://wa.me/919884344501?text=Hello%20Design%20Infinity%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.',
  google: 'https://www.google.com/search?q=Design+Infinity+Chennai',
  rating: 4.9,
  reviewCount: 137,
  founder: {
    name: 'Ar. Sivaraman Arunachalam',
    role: 'Managing Director & Chief Architect',
    photo: '/studio/founder.jpg',
    bio: 'Founded Design Infinity in 2014 with the belief that architecture is a medium engaging people and environment—never an isolated object. A Council of Architecture registered architect and NIASA Southern Zone Top-10 Best Thesis Award recipient, he champions clarity, purposeful simplicity and bespoke identity across townships, large-scale hospitality, corporate offices, retail outlets, apartments and private villas.',
  },
  quote: 'Every material, colour and finish is researched together, so the space reflects the people who live in it.',
  stats: [
    { label: 'Completed works', value: 150, suffix: '+', note: 'Residences, hospitality & workplaces' },
    { label: 'Years in practice', value: 12, suffix: '+', note: 'Founded in Chennai, 2014' },
    { label: 'Google rating', value: 4.9, decimals: 1, note: '137 verified reviews' },
    { label: 'Regional footprint', value: 4, suffix: '+', note: 'Chennai, Bangalore, Hosur & Pondicherry' },
  ] as StatItem[],
};

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'interior-architect',
    title: 'Interior Architect',
    location: 'Chennai Studio',
    type: 'Full-time',
    experience: '1–4 years',
    summary: 'Concept development, detailed working drawings, millwork joinery packages and site coordination across residential and commercial projects.',
  },
  {
    id: '3d-visualizer',
    title: '3D Visualizer & Spatial Designer',
    location: 'Chennai Studio',
    type: 'Full-time',
    experience: '2+ years',
    summary: 'Photorealistic architectural lighting, material studies and walkthrough renders in Enscape, V-Ray or 3ds Max.',
  },
  {
    id: 'site-engineer',
    title: 'Turnkey Site Execution Lead',
    location: 'Chennai & South India',
    type: 'Full-time',
    experience: '3+ years',
    summary: 'On-site supervision, vendor quality assurance, BOQ tracking and timely handover across hospitality, office and villa sites.',
  },
  {
    id: 'arch-intern',
    title: 'Architectural Intern',
    location: 'Chennai Studio',
    type: 'Internship · 6 months',
    experience: 'B.Arch / B.Des final year',
    summary: 'Hands-on exposure spanning concept boards, CAD drafting, site visits and bespoke material libraries.',
  },
];

/** Navigation entries; previewed via static 3D studio studies inside the menu. */
export const NAV = [
  { href: '/', label: 'Home', scene: 'room' as const },
  { href: '/work', label: 'Work', scene: 'interior' as const },
  { href: '/services', label: 'Services', scene: 'arch' as const },
  { href: '/journal', label: 'Journal', scene: 'room' as const },
  { href: '/contact', label: 'Contact', scene: 'interior' as const },
  { href: '/contact#careers', label: 'Careers', scene: 'arch' as const },
];

export const PROJECT_TYPES_FOR_FORM = ['Apartment', 'Independent home', 'Villa', 'Commercial'] as const;
