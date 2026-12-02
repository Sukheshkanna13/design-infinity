import MEDIA from './media.json';

export type ProjectType = 'Villas' | 'Apartments' | 'Hospitality' | 'Workplace' | 'Wellness' | 'Healthcare';
export type Sector = 'Residential' | 'Commercial';
/** Completed = photographed on site. Design = renders / walkthrough. */
export type Stage = 'Completed' | 'Design';

export type Project = {
  slug: string;
  name: string;
  city: string;
  sector: Sector;
  type: ProjectType;
  stage: Stage;
  /** Cover photo (hero, tiles, menu). */
  cover?: string;
  /** Every other view of the project, in order. */
  gallery: string[];
  /** Concept / process boards, shown before the views. */
  concept?: string[];
  /** Short line under the name, e.g. "6 bedrooms · 20,000 sq ft". */
  size?: string;
  brief: string;
  approach: string;
  highlights: string[];
  /** Studio note shown as the closing statement. */
  note: string;
  /** Muted hero clip for the home carousel. */
  film?: { video: string; poster: string; seconds: number };
};

type Media = { projects: Record<string, string[]>; hero: Record<string, { video: string; poster: string; seconds: number }> };
const M = MEDIA as Media;

/**
 * folder: slugified folder name under src/images/Projects (see scripts/build-media.mjs).
 * cover / concept: file names (without extension) inside that folder.
 */
type Raw = Omit<Project, 'cover' | 'gallery' | 'concept' | 'film'> & {
  folder?: string;
  cover: string;
  concept?: string[];
  film?: string;
};

const file = (folder: string, name: string) => `/media/projects/${folder}/${name}.jpg`;

const RAW: Raw[] = [
  {
    slug: 'abid-junaid-villa', name: 'Abid Junaid Villa', city: 'ECR, Chennai', sector: 'Residential', type: 'Villas', stage: 'Completed',
    folder: 'abid-junaid-villa-ecr-chennai', cover: '65', film: 'abid-villa',
    size: '6 bedrooms · 20,000 sq ft built-up · 1.5-acre site',
    brief: 'A six-bedroom family villa on a 1.5-acre plot off ECR, written in a Moroccan–Islamic idiom from the front gate to the home theatre.',
    approach: 'Pointed and scalloped arches, laser-cut jali screens and geometric marble inlay run through every room, so the house reads as one piece. A spiral stair with a brass balustrade rises through the double-height foyer; formal living and a twelve-seat dining room open onto the pool deck; a panelled library with billiards, a tiered home theatre and six suites complete the plan.',
    highlights: ['Moroccan–Islamic fusion architecture and interiors', 'Spiral stair under a cascading chandelier', 'Twelve-seat dining and formal majlis-style living', 'Library and games room with billiards', 'Tiered home theatre', 'Pool deck and landscaped lawns'],
    note: 'Arches, jali and inlay were drawn as one family of patterns, so the craft reads the same in every room of a twenty-thousand-square-foot house.',
  },
  {
    slug: 'sathish-villa', name: 'Sathish Villa', city: 'Mogappair, Chennai', sector: 'Residential', type: 'Villas', stage: 'Completed',
    folder: 'sathish-villa-mogappair-chennai', cover: 'design-infinity-villa-07',
    brief: 'A contemporary family villa built around a skylit courtyard, with room for tradition at its centre.',
    approach: 'A laser-cut leaf screen marks the street elevation. Inside, a cantilevered timber stair, a swing and brass lamps gather around a sunken, planted courtyard lit from above. A carved pooja room, a tree mural on the landing, warm timber bedrooms, a home office and a terrace with a spiral stair finish the house.',
    highlights: ['Skylit courtyard at the heart of the plan', 'Cantilevered floating stair', 'Carved-door pooja room', 'Laser-cut leaf screen on the façade', 'Home office and terrace deck'],
    note: 'The courtyard does the work: light, air and the family all meet in the same place.',
  },
  {
    slug: 'nishanth-villa', name: 'Nishanth Villa', city: 'ECR, Chennai', sector: 'Residential', type: 'Villas', stage: 'Completed',
    folder: 'nishanth-villa-ecr-chennai', cover: 'img-0435',
    brief: 'A beach-side weekend villa made for long lunches, a pool at dusk and a full house of guests.',
    approach: 'Guests arrive past a stone water wall with three cascades and a pair of lion sculptures. A ten-seat live-edge dining table opens onto the lawn and pool through full-height sliders, a planted green wall softens the courtyard, and a lounge-seated home theatre and stone-and-glass bathrooms complete the plan.',
    highlights: ['Cascading water-wall entrance', 'Lawn, pool and green wall courtyard', 'Live-edge ten-seat dining', 'Home theatre with recliner seating', 'Stone-clad spa bathrooms'],
    note: 'Every living space looks onto the water, and every door slides fully open onto the lawn.',
  },
  {
    slug: 'imagnum-corporate-office', name: 'iMagnum Corporate Office', city: 'Chennai', sector: 'Commercial', type: 'Workplace', stage: 'Design',
    folder: 'imagnum-corporate-interior-chennai', cover: 'view-1', film: 'imagnum',
    size: '10,000 sq ft open-ceiling office',
    brief: 'A 10,000 sq ft open-ceiling office for iMagnum Healthcare Solutions: one floor for focused work, quick meetings and a proper break.',
    approach: 'A moss-wall reception with the brand mark sets the tone. Exposed brick columns, black open ceilings and sweeping linear light coves organise long workstation bays split by planters. Glass meeting rooms, a café with a botanical mural, a games room with billiards and a lounge give the team somewhere to step away.',
    highlights: ['Moss-wall branded reception', 'Open ceiling with linear light coves', 'Planter-divided workstation bays', 'Café, games room and lounge', 'Glass-fronted conference rooms'],
    note: 'Brick, planting and light do the wayfinding, so a large open floor still feels like a set of places.',
  },
  {
    slug: 'pep-and-lip', name: 'Pep & Lip', city: 'Hosur', sector: 'Commercial', type: 'Hospitality', stage: 'Design',
    folder: 'pep-and-lip-hosur', cover: 'view-7', film: 'pep-and-lip',
    brief: 'A bright neighbourhood coffee shop in Hosur that looks inviting from the street and keeps a full room moving.',
    approach: 'A striped awning and blossoming planters lead to a white counter set against a pale tiled brand wall. Inside, sage and mustard walls, porthole mirrors, trailing greens and red spindle-back chairs give the long room a cheerful rhythm, with bar seating at the window and booths at the back.',
    highlights: ['Awning and planter street frontage', 'Branded counter and tiled feature wall', 'Porthole mirrors and hanging greens', 'Mixed bar, table and booth seating'],
    note: 'Colour and greenery carry the brand, so the room photographs as well as it serves.',
  },
  {
    slug: 'madurai-kannappar-mess', name: 'Madurai Kannappar Mess', city: 'Porur, Chennai', sector: 'Commercial', type: 'Hospitality', stage: 'Design',
    folder: 'madurai-kannappar-mess-chennai', cover: 'view-6', film: 'madurai-kannappar',
    brief: 'A traditional Chettinad mess with a sense of Madurai, planned for quick turns at lunch and long family dinners.',
    approach: 'Red oxide floors, timber pillars and rafters and terracotta jali screens set the mood. A line drawing of the Meenakshi temple gopuram covers the back wall, and a planted central column with a halo light anchors the dining hall between rows of timber tables.',
    highlights: ['Meenakshi gopuram feature wall', 'Red oxide floor and timber rafters', 'Terracotta jali screens', 'Planted column with halo lighting'],
    note: 'The room borrows from Madurai’s streets and temples without turning into a theme park.',
  },
  {
    slug: 'dinesh-residence', name: 'Dinesh Residence', city: 'T Nagar, Chennai', sector: 'Residential', type: 'Apartments', stage: 'Completed',
    folder: 'dinesh-residence-t-nagar-chennai', cover: '022a5072', film: 'dinesh-residence',
    size: '3 BHK apartment renovation',
    brief: 'A full renovation of a three-bedroom apartment: warmer light, more storage and a kitchen that works hard.',
    approach: 'A backlit TV wall with fluted panels and a lit display partition define living and dining without closing them off. Cove lighting runs through the flat, the kitchen pairs handle-less dark shutters with a terrazzo backsplash and under-cabinet light, and each bedroom gets full-height wardrobes and a study desk.',
    highlights: ['Backlit TV and display walls', 'Cove lighting throughout', 'Terrazzo-splash modular kitchen', 'Full-height bedroom wardrobes', 'Home theatre projection in the master'],
    note: 'Light and joinery were planned together, so every wall works for storage and for mood.',
  },
  {
    slug: 'pasta-bar-veneto', name: 'Pasta Bar Veneto', city: 'VR Mall, Chennai', sector: 'Commercial', type: 'Hospitality', stage: 'Design',
    folder: 'pasta-bar-veneto-vr-mall-chennai', cover: '01-pbv-front-view',
    brief: 'An Italian café-restaurant inside a mall that feels like a Venetian courtyard.',
    approach: 'Arched timber doors, exposed brick, iron balconies spilling with greenery and strings of bulbs turn a mall unit into an open-air piazza. Dark timber tables and red-cushioned chairs sit beneath black-and-white photographs and the hand-drawn brand script.',
    highlights: ['Venetian courtyard concept', 'Arched doors and iron balconies', 'Hanging greens and string lighting'],
    note: 'Inside a mall, the room needed its own sky. Balconies and string lights give it one.',
  },
  {
    slug: 'the-chocolate-room', name: 'The Chocolate Room', city: 'Phoenix Mall, Chennai', sector: 'Commercial', type: 'Hospitality', stage: 'Completed',
    folder: 'the-chocolate-room-phoenix-mall-chennai', cover: '2',
    brief: 'A chocolate café at Phoenix Mall that draws people in from the concourse and keeps them for a second cup.',
    approach: 'Warm wood-slat walls, a world map in relief and a wall of melting-chocolate silhouettes set the story. Glass display counters and gift shelving line the back, cream lounge seating fills the floor, and an outdoor terrace sits under umbrellas.',
    highlights: ['Backlit mall frontage', 'Chocolate-drip feature wall', 'Display counters and gift shelving', 'Lounge and terrace seating'],
    note: 'Everything leads the eye to the counter, which is exactly where a chocolate café wants it.',
  },
  {
    slug: 'cinema-food-xperience', name: 'Cinema Food Xperience', city: 'Besant Nagar, Chennai', sector: 'Commercial', type: 'Hospitality', stage: 'Completed',
    folder: 'cinema-food-xperience-besant-nagar-chennai', cover: '01-cfx',
    brief: 'A film-themed diner where every corner feels like a set.',
    approach: 'Checkerboard floors, yellow director’s chairs, red tufted booths and make-up-mirror bulbs set the stage. Walls of film posters and a crowd mural line the room, and the counter is built into a sky-blue camper van.',
    highlights: ['Camper-van service counter', 'Director’s-chair seating and red booths', 'Film poster and mural walls', 'Make-up mirror lighting'],
    note: 'A theme only works when the details are real. Here, the counter is an actual van.',
  },
  {
    slug: 'sudha-hospital', name: 'Sudha Hospital', city: 'Kilpauk, Chennai', sector: 'Commercial', type: 'Healthcare', stage: 'Completed',
    folder: 'sudha-hospital-kilpauk-chennai', cover: '06', concept: ['1', '2', '3', '4'],
    brief: 'A new façade and reception for a fertility and women’s care centre on a busy Kilpauk junction.',
    approach: 'The façade form was abstracted from the reproductive system: a white ACP shell with circular laser-cut patterns curves back to reveal a glazed front. Stacked mild-steel bars ventilate the face, and acoustic treatment behind it masks traffic noise for patients. The building was set to be legible from the traffic signal.',
    highlights: ['Concept-led façade abstraction', 'Laser-cut ACP shell', 'Acoustic and ventilated façade layers', 'Reception redesign'],
    note: 'The façade had to explain the hospital from a moving car. One clear form does that.',
  },
  {
    slug: 'nail-culturee-chamiers-road', name: 'Nail Culturee Spa', city: 'Chamiers Road, Chennai', sector: 'Commercial', type: 'Wellness', stage: 'Design',
    folder: 'nail-culturee-spa-chamiers-road-chennai', cover: '02-reception',
    brief: 'A flagship nail spa with a distinct mood in every room.',
    approach: 'A water feature and planting lead to a green-and-gold reception. Gold-framed tufted panels line the nail-art studio, a blush VIP room, an Egyptian-themed waxing suite and a garden-floored pedicure lounge give each service its own world.',
    highlights: ['Water-feature entrance', 'Tufted, gold-framed nail-art studio', 'Themed waxing and VIP rooms', 'Garden pedicure lounge'],
    note: 'Each room is a different treatment, so each room gets a different story.',
  },
  {
    slug: 'st-james-court', name: 'St James Court Beach Resort', city: 'Pondicherry', sector: 'Commercial', type: 'Hospitality', stage: 'Design',
    folder: 'st-james-court-pondicherry', cover: 'bar-view-1',
    brief: 'A new bar and refreshed guest rooms for a beach resort in Pondicherry.',
    approach: 'The bar mixes neon script, vertical gardens, low lounge seating and a backlit counter, with a karaoke stage behind. Two bedroom options pair timber ceilings and warm floors with green or charcoal feature walls.',
    highlights: ['Neon-lit lounge bar', 'Vertical gardens and karaoke stage', 'Two guest-room design options'],
    note: 'By day a quiet resort, by night a bar with a stage. The design holds both.',
  },
  {
    slug: 'mars-classic', name: 'Hotel Mars Classic', city: 'Pallavaram, Chennai', sector: 'Commercial', type: 'Hospitality', stage: 'Design',
    folder: 'mars-classic-pallavaram-chennai', cover: '05',
    brief: 'Lobby, corridors, rooms, suites and a banquet hall for a business hotel near the airport.',
    approach: 'Warm neutrals, timber and cove lighting run from a lounge-style lobby through corridors with sculpted lit ceilings into compact guest rooms and wider suites. The banquet hall uses marble-clad columns and diamond-panelled walls.',
    highlights: ['Lobby lounge', 'Feature-lit corridors', 'Guest rooms and suites', 'Banquet hall'],
    note: 'Calm, durable rooms for short stays, with one generous hall for the big days.',
  },
  {
    slug: 'olam-corporate-office', name: 'Olam Corporate Office', city: 'Chennai', sector: 'Commercial', type: 'Workplace', stage: 'Design',
    folder: 'olam-corporation-limited-chennai', cover: 'olam-corporate-interior-design-presentation-29',
    brief: 'An open workplace for Olam that keeps the brand’s green close at hand.',
    approach: 'Long workstation runs sit under exposed teal services and oversized drum pendants, with lime-green glass meeting rooms and brand-pattern graphics breaking up the floor.',
    highlights: ['Open-plan workstation bays', 'Brand-green glass meeting rooms', 'Exposed ceiling and drum pendants'],
    note: 'Brand colour does the zoning; the plan stays open.',
  },
  {
    slug: 'alex-villa', name: 'Alex Villa', city: 'Hathinapuram, Chennai', sector: 'Residential', type: 'Villas', stage: 'Design',
    folder: 'alex-villa-hathinapuram-chennai', cover: '7',
    brief: 'A contemporary three-level villa with a rooftop made for evenings.',
    approach: 'A layered front elevation of timber, stone and planters steps up to a rooftop deck with a plunge pool, a pergola lounge with shade sails, sun loungers and a planted perimeter.',
    highlights: ['Layered contemporary elevation', 'Rooftop plunge pool', 'Pergola lounge with shade sails'],
    note: 'The best room in the house is the roof.',
  },
  {
    slug: 're-looking-spa', name: 'Re-Looking Spa', city: 'Porur, Chennai', sector: 'Commercial', type: 'Wellness', stage: 'Completed',
    folder: 're-looking-spa-porur-chennai', cover: 're-looking-spa-design-infinity-02',
    brief: 'A full-service salon and spa with a bold brand colour.',
    approach: 'Pink and white planes, sculpted lounge seating and lit display niches frame styling stations under backlit mirrors, with a corridor of private treatment rooms beyond.',
    highlights: ['Brand-pink colour scheme', 'Backlit styling stations', 'Private treatment-room corridor'],
    note: 'One colour, used with discipline, makes a small salon instantly recognisable.',
  },
  {
    slug: 'nail-culturee-t-nagar', name: 'Nail Culturee Spa — Phase 01', city: 'T Nagar, Chennai', sector: 'Commercial', type: 'Wellness', stage: 'Completed',
    folder: 'nail-culturee-spa-t-nagar-chennai-phase-01', cover: 'nail-culturee-spa-design-infinity-03',
    brief: 'The first Nail Culturee studio: a pedicure lounge and nail bar in one bright floor.',
    approach: 'Plush cream-and-red pedicure chairs sit beneath an illuminated vine wall and soft pendants, while a curved white reception and glass polish shelving frame the nail bar.',
    highlights: ['Pedicure lounge with vine-lit wall', 'Curved reception counter', 'Nail bar with polish display'],
    note: 'Soft light and deep seats make a twenty-minute service feel like an hour off.',
  },
  {
    slug: 'eleven-sun-restaurant', name: '11 Sun Restaurant', city: 'Hosur', sector: 'Commercial', type: 'Hospitality', stage: 'Completed',
    folder: '11-sun-restaurant-hosur', cover: '20210909-073232',
    brief: 'A family restaurant in Hosur with a ceiling people remember.',
    approach: 'A gold mirrored ceiling of lit triangles runs the length of the hall above black, white and yellow seating, with a terrace dining area and a bold street frontage.',
    highlights: ['Gold triangle mirror ceiling', 'Black, white and yellow palette', 'Terrace dining'],
    note: 'One strong ceiling gives a long hall its identity.',
  },
  {
    slug: 'nail-culturee-t-nagar-phase-02', name: 'Nail Culturee Spa — Phase 02', city: 'T Nagar, Chennai', sector: 'Commercial', type: 'Wellness', stage: 'Design',
    folder: 'nail-culturee-spa-t-nagar-chennai-phase-02', cover: '01-reception',
    brief: 'The second phase at T Nagar: a darker, more luxurious black-and-gold studio.',
    approach: 'A marble reception, damask wallcovering, gold frames and lit mirrors lead to a pedicure lounge with branded wing chairs and ornate cut-work ceilings.',
    highlights: ['Black-and-gold palette', 'Marble reception', 'Wing-chair pedicure lounge'],
    note: 'Same brand, a richer chapter.',
  },
  {
    slug: 'sports-club-kolathur', name: 'Sports Club', city: 'Kolathur, Chennai', sector: 'Commercial', type: 'Wellness', stage: 'Design',
    folder: 'sports-club-kolathur-chennai', cover: 'page-7',
    brief: 'A fitness floor for a neighbourhood sports club.',
    approach: 'A neon-blue grid ceiling guides members from reception to the floor; yellow columns with motivational graphics mark the strength and cardio zones over a durable sports floor.',
    highlights: ['Neon grid reception', 'Zoned strength and cardio floor', 'High-energy yellow and blue palette'],
    note: 'Colour and light set the pace before the music does.',
  },
  {
    slug: 'parambriyam-southern-dining', name: 'Parambriyam Southern Dining', city: 'Chennai', sector: 'Commercial', type: 'Hospitality', stage: 'Completed',
    cover: '/media/carousel/4.jpg',
    brief: 'A South Indian dining room with a welcome that feels like a home’s front door.',
    approach: 'Laser-cut brass-toned screens, a lit display of traditional vessels and a timber-and-tile reception counter greet guests before the dining hall.',
    highlights: ['Cut-work screen entrance', 'Traditional vessel display', 'Timber and tile reception'],
    note: 'Tradition, told through objects guests recognise.',
  },
];

export const PROJECTS: Project[] = RAW.map(({ folder, cover, concept, film, ...p }) => {
  const all = folder ? M.projects[folder] ?? [] : [];
  const coverSrc = cover.startsWith('/') ? cover : folder ? file(folder, cover) : undefined;
  const conceptSrc = folder ? concept?.map((c) => file(folder, c)) : undefined;
  return {
    ...p,
    cover: coverSrc,
    concept: conceptSrc,
    gallery: all.filter((s) => s !== coverSrc && !conceptSrc?.includes(s)),
    film: film ? M.hero[film] : undefined,
  };
});

export const TYPE_SCOPE: Record<ProjectType, string> = {
  Villas: 'Villa architecture and interiors',
  Apartments: 'Apartment interiors',
  Hospitality: 'Restaurant, café and hotel interiors',
  Workplace: 'Office interiors',
  Wellness: 'Spa, salon and fitness interiors',
  Healthcare: 'Healthcare façade and interiors',
};

export const FILTERS = ['All', 'Villas', 'Apartments', 'Hospitality', 'Workplace', 'Wellness', 'Healthcare'] as const;
export type Filter = (typeof FILTERS)[number];

/** Home hero: films and stills, in order. Films advance when the clip ends. */
export const HERO_SLIDES: { slug: string; image?: string }[] = [
  { slug: 'abid-junaid-villa' },
  { slug: 'sathish-villa' },
  { slug: 'imagnum-corporate-office' },
  { slug: 'pasta-bar-veneto' },
  { slug: 'pep-and-lip' },
  { slug: 'olam-corporate-office' },
  { slug: 'madurai-kannappar-mess' },
  { slug: 'parambriyam-southern-dining' },
  { slug: 'dinesh-residence' },
  { slug: 'abid-junaid-villa', image: file('abid-junaid-villa-ecr-chennai', '66') },
];
export const FEATURED_SLUG = 'abid-junaid-villa';

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectNumber = (p: Project) => String(PROJECTS.indexOf(p) + 1).padStart(2, '0');

export function projectDetails(p: Project) {
  return { scope: TYPE_SCOPE[p.type], brief: p.brief, approach: p.approach, note: p.note };
}

export function formTypeFor(p: Project) {
  if (p.sector === 'Commercial') return 'Commercial';
  if (p.type === 'Villas') return 'Villa';
  if (p.type === 'Apartments') return 'Apartment';
  return 'Independent home';
}
