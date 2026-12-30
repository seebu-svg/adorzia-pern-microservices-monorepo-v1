import type { DashboardTone } from '@adorzia/ui';

export const DESIGNER_PROFILE_MEDIA = {
  coverImage:
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=85',
  coverAlt: 'Studio atelier with garment racks and fabric swatches',
  coverCaption: 'Maison Okafor studio · Lagos',
  profileImage:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=480&h=480&q=85',
  profileAlt: 'Portrait of Amara Okafor',
} as const;

export const DESIGNER_BIOGRAPHY = {
  headline:
    'Material-led eveningwear, considered tailoring and slow-made textiles.',
  paragraphs: [
    'Amara Okafor is a senior fashion designer and the founder of Maison Okafor, a Lagos studio focused on sculptural eveningwear and modular resort tailoring. Her work begins with cloth: she studies how a fabric falls, moves and ages before drawing the first silhouette.',
    'Over eight years she has led collections for Maison Lumière, Atelier Serein and N° 19 Studio, building garments that balance couture hand-finishing with practical, repeatable production. Her practice pairs hand-drawn textile research with digital prototyping in CLO 3D.',
    'Amara works closely with local artisans and mills, preferring limited runs, natural fibres and repair-friendly construction. She mentors young designers through the Maison Okafor studio programme and contributes to industry panels on circular fashion.',
  ],
  quote:
    'A garment should feel inevitable on the body: quiet in construction, confident in silhouette, and honest about how it was made.',
  highlights: [
    '8 years in luxury womenswear',
    '14 collections delivered',
    '6 brand collaborations',
    '3 published editorials',
  ],
  signature: 'Amara Okafor, Founder & Senior Designer',
} as const;

export interface ProfileSpecialization {
  id: string;
  name: string;
  description: string;
  years: number;
  focus: 'Core' | 'Specialist' | 'Emerging';
  tone: DashboardTone;
}

export const PROFILE_SPECIALIZATIONS: readonly ProfileSpecialization[] = [
  {
    id: 'spec-eveningwear',
    name: 'Eveningwear',
    description:
      'Sculpted occasionwear built on architectural draping, structured corsetry and fluid silk finishes.',
    years: 8,
    focus: 'Core',
    tone: 'accent',
  },
  {
    id: 'spec-tailoring',
    name: 'Tailoring',
    description:
      'Soft-tailored resort and capsule pieces with modular construction and precise fit engineering.',
    years: 6,
    focus: 'Core',
    tone: 'primary',
  },
  {
    id: 'spec-textile',
    name: 'Textile design',
    description:
      'Hand-drawn prints, embroidered surfaces and cloth research developed with artisan mills.',
    years: 5,
    focus: 'Specialist',
    tone: 'info',
  },
  {
    id: 'spec-bridal',
    name: 'Bridal & couture',
    description:
      'Hand-embellished bridal separates and couture toiles focused on lightness and movement.',
    years: 4,
    focus: 'Emerging',
    tone: 'success',
  },
];

export interface ProfileEducation {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  detail: string;
  honors: string;
}

export const PROFILE_EDUCATION: readonly ProfileEducation[] = [
  {
    id: 'edu-bdes',
    degree: 'B.Des. Fashion Design',
    institution: 'Pakistan Institute of Fashion & Design',
    location: 'Lahore, Pakistan',
    period: '2016 – 2020',
    detail:
      'Graduated with distinction. Thesis explored modular eveningwear and hand-finished textile surfaces.',
    honors: 'Dean’s List · 2019',
  },
  {
    id: 'edu-pattern',
    degree: 'Advanced Pattern Making Certificate',
    institution: 'London College of Fashion',
    location: 'London, United Kingdom',
    period: '2021',
    detail:
      'Short specialization in couture pattern drafting, draping and fit engineering.',
    honors: 'Couture draping distinction',
  },
];

export interface ProfileExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Freelance' | 'Contract';
  current?: boolean;
  summary: string;
  highlights: readonly string[];
}

export const PROFILE_EXPERIENCE: readonly ProfileExperience[] = [
  {
    id: 'exp-maison-okafor',
    role: 'Senior Fashion Designer & Founder',
    company: 'Maison Okafor',
    location: 'Lagos, Nigeria',
    period: '2023 – Present',
    type: 'Full-time',
    current: true,
    summary:
      'Lead designer for eveningwear and resort capsules, directing concept, textile development, fitting and brand partnerships.',
    highlights: [
      'Directed the Atelier Noir SS27 runway collection from first sketch to final fit.',
      'Signed 4 brand capsule partnerships and grew studio revenue by 38%.',
      'Built a small artisan atelier focused on hand finishing and limited runs.',
    ],
  },
  {
    id: 'exp-atelier-serein',
    role: 'Designer',
    company: 'Atelier Serein',
    location: 'Lagos, Nigeria',
    period: '2021 – 2023',
    type: 'Full-time',
    summary:
      'Developed occasionwear lines and led fittings across ready-to-wear and private client collections.',
    highlights: [
      'Authored 8 womenswear looks for The New Heirloom spring collection.',
      'Introduced digital pattern archives that reduced sampling time by 20%.',
    ],
  },
  {
    id: 'exp-n19-studio',
    role: 'Textile & Print Designer',
    company: 'N° 19 Studio',
    location: 'Lahore, Pakistan',
    period: '2020 – 2021',
    type: 'Contract',
    summary:
      'Created hand-drawn botanical prints and surface treatments for capsule collections.',
    highlights: [
      'Delivered the botanical print story used across three capsule styles.',
      'Coordinated screen-printing trials with two family-run mills.',
    ],
  },
];

export type ProfileSkillLevel = 'Expert' | 'Advanced' | 'Intermediate';
export type ProfileSkillCategory =
  | 'Design'
  | 'Technical'
  | 'Production'
  | 'Business';

export interface ProfileSkill {
  id: string;
  name: string;
  level: ProfileSkillLevel;
  category: ProfileSkillCategory;
  detail: string;
}

export const PROFILE_SKILLS: readonly ProfileSkill[] = [
  {
    id: 'skill-fashion-design',
    name: 'Fashion design',
    level: 'Expert',
    category: 'Design',
    detail: 'Concept to final collection direction.',
  },
  {
    id: 'skill-draping',
    name: 'Draping & silhouette development',
    level: 'Expert',
    category: 'Design',
    detail: 'Toile work, bias cutting and structured forms.',
  },
  {
    id: 'skill-textile-development',
    name: 'Textile & print development',
    level: 'Advanced',
    category: 'Design',
    detail: 'Hand-drawn repeats, dye trials and mill briefs.',
  },
  {
    id: 'skill-art-direction',
    name: 'Editorial art direction',
    level: 'Advanced',
    category: 'Design',
    detail: 'Lookbook styling and shoot direction.',
  },
  {
    id: 'skill-clo3d',
    name: 'CLO 3D',
    level: 'Intermediate',
    category: 'Technical',
    detail: 'Digital prototypes and fit iteration.',
  },
  {
    id: 'skill-flats',
    name: 'Technical flats & spec sheets',
    level: 'Expert',
    category: 'Technical',
    detail: 'Production-ready drawings and measurement charts.',
  },
  {
    id: 'skill-pattern-cutting',
    name: 'Pattern cutting',
    level: 'Advanced',
    category: 'Production',
    detail: 'Couture blocks, grading and fit corrections.',
  },
  {
    id: 'skill-costing',
    name: 'Costing & supplier negotiation',
    level: 'Intermediate',
    category: 'Business',
    detail: 'Sampling budgets and mill terms.',
  },
];

export const PROFILE_SKILL_CATEGORIES: readonly {
  id: 'all' | ProfileSkillCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'Design', label: 'Design' },
  { id: 'Technical', label: 'Technical' },
  { id: 'Production', label: 'Production' },
  { id: 'Business', label: 'Business' },
];

export interface ProfileSocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description: string;
  tone: DashboardTone;
}

export const PROFILE_SOCIAL_LINKS: readonly ProfileSocialLink[] = [
  {
    id: 'social-website',
    platform: 'Portfolio website',
    handle: 'amaraokafor.studio',
    url: 'https://amaraokafor.studio',
    description: 'Personal portfolio and commission enquiries.',
    tone: 'primary',
  },
  {
    id: 'social-instagram',
    platform: 'Instagram',
    handle: '@amaraokafor',
    url: 'https://instagram.com/amaraokafor',
    description: 'Studio process, fittings and behind-the-scenes.',
    tone: 'accent',
  },
  {
    id: 'social-linkedin',
    platform: 'LinkedIn',
    handle: 'Amara Okafor',
    url: 'https://linkedin.com/in/amaraokafor',
    description: 'Professional experience and brand collaborations.',
    tone: 'info',
  },
  {
    id: 'social-behance',
    platform: 'Behance',
    handle: 'amaraokafor',
    url: 'https://behance.net/amaraokafor',
    description: 'Illustrations, flat sketches and moodboards.',
    tone: 'success',
  },
];

export interface ProfileVerificationCheck {
  id: string;
  label: string;
  detail: string;
  verified: boolean;
}

export const PROFILE_VERIFICATION = {
  status: 'Verified designer',
  summary:
    'Identity, studio and professional record reviewed by the Adorzia verification team.',
  verifiedAt: 'Verified 12 Nov 2026',
  nextReview: 'Next review Nov 2027',
  checks: [
    {
      id: 'verification-identity',
      label: 'Government identity',
      detail: 'ID document confirmed · 12 Nov 2026',
      verified: true,
    },
    {
      id: 'verification-email',
      label: 'Email address',
      detail: 'amara@maisonokafor.com confirmed',
      verified: true,
    },
    {
      id: 'verification-studio',
      label: 'Studio & business',
      detail: 'Maison Okafor registered business confirmed',
      verified: true,
    },
    {
      id: 'verification-portfolio',
      label: 'Portfolio review',
      detail: 'Featured works reviewed by the Studio team',
      verified: true,
    },
    {
      id: 'verification-credentials',
      label: 'Education & experience',
      detail: 'B.Des. and role history checked with references',
      verified: true,
    },
    {
      id: 'verification-payout',
      label: 'Payout account',
      detail: 'Studio bank account connected for payouts',
      verified: true,
    },
  ] satisfies readonly ProfileVerificationCheck[],
} as const;

export interface ProfileProfessionalStat {
  id: string;
  label: string;
  value: string;
  context: string;
  tone: DashboardTone;
}

/** Career milestones displayed on Profile, kept separate from Adorzia ranks. */
export const PROFILE_PROFESSIONAL_STATS: readonly ProfileProfessionalStat[] = [
  {
    id: 'stat-years',
    label: 'Years of experience',
    value: '8',
    context: 'Luxury womenswear practice',
    tone: 'accent',
  },
  {
    id: 'stat-collections',
    label: 'Collections delivered',
    value: '14',
    context: 'Runway, bridal & capsules',
    tone: 'primary',
  },
  {
    id: 'stat-collaborations',
    label: 'Brand collaborations',
    value: '6',
    context: 'Houses & independent studios',
    tone: 'info',
  },
  {
    id: 'stat-editorials',
    label: 'Published editorials',
    value: '3',
    context: 'Press & editorial features',
    tone: 'success',
  },
];
