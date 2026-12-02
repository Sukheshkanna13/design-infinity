/** Client logos (src/images/Clientele → public/media/clients). `project` links to a case study. */
export type Client = { name: string; logo: string; sector: string; project?: string };

const L = (f: string) => `/media/clients/${f}.jpg`;

export const CLIENTS: Client[] = [
  { name: 'Olam', logo: L('olam'), sector: 'Workplace', project: 'olam-corporate-office' },
  { name: 'iMagnum Healthcare Solutions', logo: L('imagnum'), sector: 'Workplace', project: 'imagnum-corporate-office' },
  { name: 'Sudha Hospitals', logo: L('sudha-hospital'), sector: 'Healthcare', project: 'sudha-hospital' },
  { name: 'St James Court Beach Resort', logo: L('st-james-court'), sector: 'Hospitality', project: 'st-james-court' },
  { name: 'The Chocolate Room', logo: L('the-chocolate-room'), sector: 'Hospitality', project: 'the-chocolate-room' },
  { name: 'Pasta Bar Veneto', logo: L('925754619s'), sector: 'Hospitality', project: 'pasta-bar-veneto' },
  { name: 'Madurai Kannappar Mess', logo: L('images'), sector: 'Hospitality', project: 'madurai-kannappar-mess' },
  { name: 'Pep & Lip', logo: L('pep-and-lip'), sector: 'Hospitality', project: 'pep-and-lip' },
  { name: 'Cinema Food Xperience', logo: L('cfx'), sector: 'Hospitality', project: 'cinema-food-xperience' },
  { name: 'Nail Culturee', logo: L('nail-c'), sector: 'Wellness', project: 'nail-culturee-chamiers-road' },
  { name: 'Hotel Mars Classic', logo: L('mars-classic'), sector: 'Hospitality', project: 'mars-classic' },
  { name: 'Parambriyam Southern Dining', logo: L('parambariam'), sector: 'Hospitality', project: 'parambriyam-southern-dining' },
  { name: 'Westminster Healthcare', logo: L('westminster'), sector: 'Healthcare' },
  { name: 'Fullerton India', logo: L('fullerton'), sector: 'Workplace' },
  { name: 'Radiant Star Group', logo: L('unnamed'), sector: 'Corporate' },
  { name: 'Orchid Highlands, Munnar', logo: L('orchid'), sector: 'Hospitality' },
  { name: 'Hotel Harini Bhavan', logo: L('harini-bhavan'), sector: 'Hospitality' },
  { name: 'Kumarakom Restaurant', logo: L('kumarakom'), sector: 'Hospitality' },
  { name: 'Barbecue ’n Biryani', logo: L('bbq'), sector: 'Hospitality' },
  { name: 'Dosa Village', logo: L('dosa-village'), sector: 'Hospitality' },
  { name: 'Goldan Parks Inn', logo: L('gpi'), sector: 'Hospitality' },
  { name: 'EVP Film City', logo: L('evp'), sector: 'Leisure' },
  { name: 'Global Gold Foundation', logo: L('global-gold-foundation'), sector: 'Corporate' },
  { name: 'BSCPL', logo: L('bscpl'), sector: 'Corporate' },
  { name: 'FE — Be Better Informed', logo: L('fe'), sector: 'Corporate' },
];
