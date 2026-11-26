export type ProjectType = 'Villas' | 'Homes' | 'Apartments' | 'Hospitality' | 'Retail' | 'Workplace' | 'Education' | 'Wellness';
export type Sector = 'Residential' | 'Commercial';

export type Project = {
  slug: string;
  name: string;
  city: string;
  sector: Sector;
  type: ProjectType;
  /** Cover photo. Missing = "Photograph to come" placeholder everywhere. */
  cover?: string;
  /** Extra site photographs (living, detail, bedroom, evening…). */
  gallery?: string[];
  plan?: string;
  renders?: string[];
  brief?: string;
  quote?: string;
  client?: string;
};

const U = 'https://designinfinity.co.in/wp-content/uploads/2015/';
const slugify = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const RAW: Omit<Project, 'slug'>[] = [
  { name: 'KKR Farm Master Villa', city: 'ECR, Chennai', sector: 'Residential', type: 'Villas', cover: U + '12/Master0.jpg' },
  { name: 'Dr. Sudhir’s Residence', city: 'Chennai', sector: 'Residential', type: 'Homes', cover: U + '10/sudhir0.jpg' },
  { name: 'Vibhaa Fashions', city: 'Chennai', sector: 'Commercial', type: 'Retail', cover: U + '10/vibhaa0.jpg' },
  { name: 'Pradati Residence', city: 'Erode', sector: 'Residential', type: 'Homes', cover: U + '10/pr0.jpg' },
  { name: 'Abdul Residence', city: 'Chennai', sector: 'Residential', type: 'Homes', cover: U + '10/abdulr0.jpg' },
  { name: 'Kaayal Fashions', city: 'Velachery, Chennai', sector: 'Commercial', type: 'Retail', cover: U + '10/kf0.jpg' },
  { name: 'Office Bangalore', city: 'Bangalore', sector: 'Commercial', type: 'Workplace', cover: U + '10/officeb0.jpg' },
  { name: 'Mahatma Gandhi School', city: 'Chennai', sector: 'Commercial', type: 'Education', cover: U + '10/mahatmaschl0.jpg' },
  { name: 'Villa Interiors Yercaud', city: 'Yercaud', sector: 'Residential', type: 'Villas' },
  { name: 'Villa Interiors Mogappair', city: 'Mogappair, Chennai', sector: 'Residential', type: 'Villas' },
  { name: 'Villa Interiors Erode', city: 'Erode', sector: 'Residential', type: 'Villas' },
  { name: 'Nish Beach House', city: 'ECR, Chennai', sector: 'Residential', type: 'Villas' },
  { name: 'Twin Pearl', city: 'Chennai', sector: 'Residential', type: 'Apartments' },
  { name: 'Metrozone Apartment', city: 'Anna Nagar, Chennai', sector: 'Residential', type: 'Apartments' },
  { name: 'Sathish Apartment', city: 'Chennai', sector: 'Residential', type: 'Apartments' },
  { name: 'Ali Residence', city: 'Bangalore', sector: 'Residential', type: 'Homes' },
  { name: 'SRM Hotel', city: 'Chennai', sector: 'Commercial', type: 'Hospitality' },
  { name: 'Sha-e-Darbar', city: 'Bangalore', sector: 'Commercial', type: 'Hospitality' },
  { name: 'Red Onion Restaurant', city: 'Bangalore', sector: 'Commercial', type: 'Hospitality' },
  { name: 'Kumarakom Restaurant', city: 'Chennai', sector: 'Commercial', type: 'Hospitality' },
  { name: 'Parambriyam Southern Dining', city: 'Chennai', sector: 'Commercial', type: 'Hospitality' },
  { name: 'Nail Culturee Spa', city: 'Chennai', sector: 'Commercial', type: 'Wellness' },
];

export const PROJECTS: Project[] = RAW.map((p) => ({ ...p, slug: slugify(p.name) }));

/** Fallback copy per typology until each project has its own brief + quote. */
export const TYPE_COPY: Record<ProjectType, { scope: string; brief: string; quote: string; who: string }> = {
  Villas: { scope: 'Full villa interiors', brief: 'A weekend-scale home that feels calm with twelve people in it, and just as easy for two.', quote: 'Every room feels considered, and the whole family actually lives in all of them.', who: 'Villa owner' },
  Homes: { scope: 'Full home interiors', brief: 'A family home with storage everywhere, rooms that age well and a living room made for hosting.', quote: 'The rooms look exactly like the views we approved, down to the last lamp.', who: 'Homeowner' },
  Apartments: { scope: 'Apartment interiors', brief: 'Make every square foot work: a generous living room, real storage and a clear path to the balcony.', quote: 'Nothing in the flat feels squeezed. It feels twice the size it is.', who: 'Apartment owner' },
  Retail: { scope: 'Showroom fit-out', brief: 'A showroom that reads from the street, moves customers through every rack and photographs well.', quote: 'Customers stop at the entrance to take pictures before they walk in.', who: 'Store owner' },
  Workplace: { scope: 'Office fit-out', brief: 'Focused work, open collaboration and a reception that sets the tone for every visitor.', quote: 'The team chose to come back to the office. That says enough.', who: 'Founder' },
  Education: { scope: 'Campus interiors', brief: 'Bright, durable spaces that stay calm with hundreds of children moving through them each day.', quote: 'Classrooms are brighter, quieter and far easier to keep clean.', who: 'School management' },
  Hospitality: { scope: 'Restaurant and hotel interiors', brief: 'A dining room with a sense of place, quick service paths and light that shifts from lunch to dinner.', quote: 'Guests ask who designed the room before they ask for the menu.', who: 'Restaurateur' },
  Wellness: { scope: 'Spa and salon fit-out', brief: 'A quiet, hygienic space where every station feels private and the light flatters.', quote: 'Clients say it is the calmest hour of their week.', who: 'Spa owner' },
};

export const FILTERS = ['All', 'Villas', 'Homes', 'Apartments', 'Hospitality', 'Retail', 'Workplace', 'Education', 'Wellness'] as const;
export type Filter = (typeof FILTERS)[number];

/** Order of the home hero carousel. */
export const HERO_SLUGS = ['kkr-farm-master-villa', 'dr-sudhirs-residence', 'pradati-residence', 'abdul-residence', 'vibhaa-fashions', 'kaayal-fashions', 'office-bangalore', 'mahatma-gandhi-school'];
export const FEATURED_SLUG = 'dr-sudhirs-residence';

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectNumber = (p: Project) => String(PROJECTS.indexOf(p) + 1).padStart(2, '0');

export function projectDetails(p: Project) {
  const t = TYPE_COPY[p.type];
  return {
    scope: t.scope,
    brief: p.brief ?? t.brief,
    quote: p.quote ?? t.quote,
    client: p.client ?? t.who,
    approach: `${t.scope}, from measured survey to handover. Layout, renders, joinery and lighting were resolved on paper before work began on site, so the finished rooms match the approved views.`,
  };
}

export function formTypeFor(p: Project) {
  if (p.sector === 'Commercial') return 'Commercial';
  if (p.type === 'Villas') return 'Villa';
  if (p.type === 'Apartments') return 'Apartment';
  return 'Independent home';
}
