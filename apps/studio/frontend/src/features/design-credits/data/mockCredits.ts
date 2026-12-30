export type CreditStatus =
  | 'Verified'
  | 'Awaiting Brand Confirmation'
  | 'Under Review'
  | 'Disputed';
export interface DesignCredit {
  id: string;
  /** Server UUID for credit mutations when the record is loaded from the live API. */
  serverId?: string;
  title: string;
  brand: string;
  category: string;
  role: string[];
  summary: string;
  image: string;
  season: string;
  year: string;
  releaseDate: string;
  status: CreditStatus;
  passport: string;
  contribution: string;
  responsibilities: string[];
  collaborators: string[];
  verificationDate?: string;
  issuingOrganization: string;
  createdAt: string;
  updatedAt: string;
}

const fashionImage = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
export const INITIAL_CREDITS: DesignCredit[] = [
  {
    id: 'ADC-2025-0184',
    title: 'The Imperial Edit',
    brand: 'Maison Aurelle',
    category: 'Eveningwear',
    role: ['Lead Fashion Designer'],
    summary:
      'Led the collection’s silhouette language and developed eight occasionwear looks from first sketch through final fitting.',
    image: fashionImage('photo-1539109534531-0d2c7b8c20d8'),
    season: 'Spring',
    year: '2025',
    releaseDate: '2025-03-18',
    status: 'Verified',
    passport: 'DDP-MA-25-0184',
    contribution:
      'Set a modern formalwear direction rooted in fluid tailoring. Translated the initial concept into a cohesive eight-look edit and partnered with the atelier through sampling and final fit approval.',
    responsibilities: [
      'Silhouette and design direction',
      'Eight garment designs',
      'Fit reviews and design sign-off',
    ],
    collaborators: [
      'Mina Rahman · Textile Designer',
      'Omar Siddiqui · Technical Designer',
    ],
    verificationDate: '2025-03-12',
    issuingOrganization: 'Maison Aurelle · Design Office',
    createdAt: '2025-02-22',
    updatedAt: '2025-03-18',
  },
  {
    id: 'ADC-2024-0902',
    title: 'Indigo Heritage',
    brand: 'Studio Mehr',
    category: 'Textiles',
    role: ['Textile Designer'],
    summary:
      'Created a hand-developed indigo print language used across the studio’s three-piece capsule.',
    image: fashionImage('photo-1529139574466-a303027c1d8b'),
    season: 'Resort',
    year: '2024',
    releaseDate: '2024-11-02',
    status: 'Verified',
    passport: 'DDP-SM-24-0902',
    contribution:
      'Researched regional resist-dye techniques and developed original motifs for a contemporary cotton capsule, coordinating strike-offs with the print atelier.',
    responsibilities: [
      'Textile research',
      'Original print artwork',
      'Strike-off review',
    ],
    collaborators: ['Elena Costa · Fashion Designer'],
    verificationDate: '2024-10-24',
    issuingOrganization: 'Studio Mehr · Brand Partnerships',
    createdAt: '2024-09-10',
    updatedAt: '2024-11-02',
  },
  {
    id: 'ADC-2025-0271',
    title: 'The Modern Muse',
    brand: 'Atelier Noor',
    category: 'Ready-to-wear',
    role: ['Contributing Designer'],
    summary:
      'Contributed layered styling studies and three garment concepts for the seasonal campaign collection.',
    image: fashionImage('photo-1483985988355-763728e1935b'),
    season: 'Autumn/Winter',
    year: '2025',
    releaseDate: '2025-08-14',
    status: 'Awaiting Brand Confirmation',
    passport: 'DDP-AN-25-0271',
    contribution:
      'Developed three layered looks and supported the design team with fabric pairings and styling iterations for campaign samples.',
    responsibilities: [
      'Look development',
      'Fabric pairing',
      'Campaign sample review',
    ],
    collaborators: [
      'Hana Lee · Creative Director',
      'Zara Malik · Fashion Designer',
    ],
    issuingOrganization: 'Adorzia Studio (simulated)',
    createdAt: '2025-07-06',
    updatedAt: '2025-07-08',
  },
  {
    id: 'ADC-2025-0116',
    title: 'Sovereign Silhouettes',
    brand: 'Maison Elara',
    category: 'Couture',
    role: ['Creative Director'],
    summary:
      'Directed the creative concept and design review for a six-look couture presentation.',
    image: fashionImage('photo-1509631179647-0177331693ae'),
    season: 'Spring',
    year: '2025',
    releaseDate: '2025-04-05',
    status: 'Verified',
    passport: 'DDP-ME-25-0116',
    contribution:
      'Established the collection narrative, shaped the silhouette direction and guided a multidisciplinary atelier team from concept to presentation.',
    responsibilities: [
      'Creative concept',
      'Collection direction',
      'Atelier design reviews',
    ],
    collaborators: [
      'Samira Qureshi · Pattern Maker',
      'Noor Shah · Embroidery Designer',
    ],
    verificationDate: '2025-03-27',
    issuingOrganization: 'Maison Elara · Executive Studio',
    createdAt: '2025-03-02',
    updatedAt: '2025-04-05',
  },
  {
    id: 'ADC-2025-0319',
    title: 'Botanical Narratives',
    brand: 'The Loom Collective',
    category: 'Print Design',
    role: ['Print Designer'],
    summary:
      'Developed a botanical motif family and coordinated color separations for a spring fabric story.',
    image: fashionImage('photo-1490481651871-ab68de25d43d'),
    season: 'Spring',
    year: '2026',
    releaseDate: '2026-02-12',
    status: 'Under Review',
    passport: 'DDP-TLC-26-0319',
    contribution:
      'Translated field sketches into a repeat print family with coordinated colorways for responsibly sourced linen and cotton.',
    responsibilities: [
      'Motif development',
      'Repeat artwork',
      'Color separation review',
    ],
    collaborators: ['Iris Chen · Surface Designer'],
    issuingOrganization: 'Adorzia Studio (simulated)',
    createdAt: '2025-12-04',
    updatedAt: '2025-12-12',
  },
  {
    id: 'ADC-2024-0713',
    title: 'Gilded Legacy',
    brand: 'Atelier Zahra',
    category: 'Embellishment',
    role: ['Embroidery Designer'],
    summary:
      'Designed hand-embroidery placements for four ceremonial looks; attribution is being reviewed.',
    image: fashionImage('photo-1515886657613-9f3515b0c78f'),
    season: 'Autumn/Winter',
    year: '2024',
    releaseDate: '2024-09-21',
    status: 'Disputed',
    passport: 'DDP-AZ-24-0713',
    contribution:
      'Designed placement maps and stitch samples for four looks. A dispute is open to clarify the final role wording and the collection credit line.',
    responsibilities: [
      'Embroidery concept',
      'Placement mapping',
      'Sample review',
    ],
    collaborators: ['Sana Iqbal · Fashion Designer'],
    issuingOrganization: 'Adorzia Studio (simulated)',
    createdAt: '2024-08-18',
    updatedAt: '2025-12-02',
  },
];

export const CREATIVE_ROLES = [
  'Creative Director',
  'Lead Fashion Designer',
  'Fashion Designer',
  'Assistant Designer',
  'Textile Designer',
  'Print Designer',
  'Jewelry Designer',
  'Technical Designer',
  'Fashion Illustrator',
  'Pattern Maker',
  'Embroidery Designer',
  'Surface Designer',
  'Concept Designer',
  'Design Researcher',
  'Contributing Designer',
];
