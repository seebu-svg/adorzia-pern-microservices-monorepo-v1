import { appUrls } from '../utils/env';
import { getBrandProfile } from './brandProfiles';
import { getDesignerProfile } from './designerProfiles';
import {
  OPPORTUNITY_DIRECTORY,
  formatOpportunityDate,
  getOpportunityBySlug,
  type OpportunityOrganisationKind,
  type OpportunityRecord,
  type OpportunityStatus,
  type OpportunityType,
  type OpportunityWorkMode,
} from './opportunities';

const studioUrl = appUrls.studio;

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface OpportunityOrganisationProfile {
  name: string;
  slug: string;
  kind: OpportunityOrganisationKind;
  kindLabel: string;
  href: string;
  profileCta: string;
  mark: string;
  tone: string;
  verified: boolean;
  city: string;
  country: string;
  specialisation: string;
  tagline: string;
  bio: string;
  since: string;
  website: string | null;
  followers: number;
  stats: readonly { label: string; value: string }[];
  focus: string;
}

export interface OpportunityBrief {
  summary: string;
  paragraphs: readonly [string, string, string];
  objectives: readonly [string, string, string];
  focusAreas: readonly string[];
  keywords: readonly string[];
}

export interface OpportunitySpecialisation {
  title: string;
  level: 'Core' | 'Supporting';
  description: string;
}

export interface OpportunityEligibilityCriterion {
  label: string;
  detail: string;
}

export interface OpportunityDeliverable {
  number: string;
  title: string;
  stage: string;
  description: string;
}

export interface OpportunityCompensation {
  headline: string;
  band: string;
  structure: string;
  schedule: readonly string[];
  includes: readonly string[];
  note: string;
}

export interface OpportunityContract {
  type: string;
  structure: string;
  summary: string;
  facts: readonly { label: string; value: string }[];
  terms: readonly string[];
}

export interface OpportunityTimelineEntry {
  label: string;
  date: string;
  detail: string;
}

export interface OpportunityDeadline {
  date: string;
  iso: string;
  status: OpportunityStatus;
  summary: string;
  reviewNote: string;
  steps: readonly string[];
  facts: readonly { label: string; value: string }[];
}

export interface OpportunityPolicyPoint {
  title: string;
  detail: string;
}

export interface OpportunityAttributionTerms {
  summary: string;
  creditLine: string;
  points: readonly OpportunityPolicyPoint[];
  reportHref: string;
}

export interface OpportunityIntellectualProperty {
  summary: string;
  ownership: string;
  license: string;
  points: readonly OpportunityPolicyPoint[];
  disclaimer: string;
}

export interface OpportunityApplicationStep {
  number: string;
  title: string;
  detail: string;
}

export interface OpportunityApplication {
  summary: string;
  applyHref: string;
  studioHref: string;
  profileHref: string;
  steps: readonly OpportunityApplicationStep[];
  checklist: readonly string[];
  note: string;
}

export interface OpportunityProfile extends OpportunityRecord {
  organisationInfo: OpportunityOrganisationProfile;
  brief: OpportunityBrief;
  specialisations: readonly OpportunitySpecialisation[];
  eligibility: readonly OpportunityEligibilityCriterion[];
  deliverables: readonly OpportunityDeliverable[];
  compensationDetails: OpportunityCompensation;
  contract: OpportunityContract;
  timeline: readonly OpportunityTimelineEntry[];
  applicationDeadline: OpportunityDeadline;
  attribution: OpportunityAttributionTerms;
  intellectualProperty: OpportunityIntellectualProperty;
  application: OpportunityApplication;
  similar: readonly OpportunityRecord[];
  shareUrl: string;
}

/* -------------------------------------------------------------------------- */
/* Shared helpers                                                             */
/* -------------------------------------------------------------------------- */

const TYPE_NOUN: Record<OpportunityType, string> = {
  'Paid Design Projects': 'paid design project',
  'Freelance Opportunities': 'freelance engagement',
  'Full-Time Positions': 'full-time position',
  Internships: 'paid internship',
  'Design Commissions': 'design commission',
};

function stripPeriod(value: string) {
  return value.trim().replace(/\.$/, '');
}

function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function internshipMonths(record: OpportunityRecord) {
  const match = /^(\d+)-month/.exec(record.commitment.toLowerCase());
  const months = match?.[1] ? Number(match[1]) : 6;
  return Number.isFinite(months) && months > 0 ? months : 6;
}

function projectDurationDays(record: OpportunityRecord) {
  switch (record.type) {
    case 'Paid Design Projects':
      return 84;
    case 'Freelance Opportunities':
      return 90;
    case 'Design Commissions':
      return 56;
    case 'Internships':
      return internshipMonths(record) * 30;
    case 'Full-Time Positions':
    default:
      return 90;
  }
}

function internshipStages(
  months: number,
): readonly [string, string, string, string] {
  if (months >= 6) {
    return [
      'Month 1',
      'Months 2–3',
      `Months 4–${months - 1}`,
      `Month ${months}`,
    ];
  }
  return [
    'Month 1',
    `Month ${Math.min(2, months)}`,
    `Month ${Math.min(Math.max(3, months - 1), months)}`,
    `Month ${months}`,
  ];
}

/* -------------------------------------------------------------------------- */
/* Organisation builders                                                      */
/* -------------------------------------------------------------------------- */

function buildBrandOrganisation(
  record: OpportunityRecord,
): OpportunityOrganisationProfile {
  const profile = getBrandProfile(record.organisationSlug);
  const signature =
    profile?.pillars.find((pillar) => pillar.label === 'Signature silhouettes')
      ?.value ?? '';
  const materials =
    profile?.pillars.find((pillar) => pillar.label === 'Materials & craft')
      ?.value ?? '';
  const followers = profile?.followers ?? 0;

  return {
    name: record.organisation,
    slug: record.organisationSlug,
    kind: 'Brand',
    kindLabel: 'Fashion House',
    href: record.organisationHref,
    profileCta: 'View brand profile',
    mark: record.mark,
    tone: record.tone,
    verified: record.verified,
    city: record.city,
    country: record.country,
    specialisation: profile?.category ?? 'Fashion design',
    tagline:
      profile?.tagline ??
      `${record.organisation} is a fashion house based in ${record.city}.`,
    bio:
      profile?.overview[0] ??
      `${record.organisation} is a fashion house based in ${record.city}, ${record.country}.`,
    since: profile ? `Founded ${profile.foundedYear}` : 'Fashion house',
    website: profile?.website ?? null,
    followers,
    stats: [
      { label: 'Collections', value: String(profile?.collections ?? 0) },
      { label: 'Collaborations', value: String(profile?.collaborators ?? 0) },
      { label: 'Followers', value: followers.toLocaleString('en-US') },
      {
        label: 'Verification',
        value:
          profile?.verification.status ??
          (record.verified ? 'Verified by Adorzia' : 'In review'),
      },
    ],
    focus: stripPeriod(`${signature} ${materials}`),
  };
}

function buildDesignerOrganisation(
  record: OpportunityRecord,
): OpportunityOrganisationProfile {
  const profile = getDesignerProfile(record.organisationSlug);
  const followers = profile?.followers ?? 0;

  return {
    name: record.organisation,
    slug: record.organisationSlug,
    kind: 'Independent studio',
    kindLabel: 'Independent Studio',
    href: record.organisationHref,
    profileCta: 'View studio profile',
    mark: record.mark,
    tone: record.tone,
    verified: record.verified,
    city: record.city,
    country: record.country,
    specialisation: profile?.specialisation ?? 'Independent design',
    tagline:
      profile?.tagline ?? `An independent studio based in ${record.city}.`,
    bio:
      profile?.bio[0] ??
      `${record.organisation} is an independent studio based in ${record.city}, ${record.country}.`,
    since: profile
      ? `On Adorzia since ${profile.joinedYear}`
      : 'Independent studio',
    website:
      profile?.socials.find((social) => social.label === 'Website')?.href ??
      null,
    followers,
    stats: [
      { label: 'Collections', value: String(profile?.collections ?? 0) },
      {
        label: 'Collaborations',
        value: String(profile?.brandsWorkedWith.length ?? 0),
      },
      { label: 'Followers', value: followers.toLocaleString('en-US') },
      {
        label: 'Verification',
        value: record.verified ? 'Verified by Adorzia' : 'In review',
      },
    ],
    focus: stripPeriod(
      `${profile?.signatureStyle.silhouettes ?? ''} ${profile?.signatureStyle.materials ?? ''}`,
    ),
  };
}

function buildOrganisation(
  record: OpportunityRecord,
): OpportunityOrganisationProfile {
  return record.organisationKind === 'Brand'
    ? buildBrandOrganisation(record)
    : buildDesignerOrganisation(record);
}

/* -------------------------------------------------------------------------- */
/* Section builders                                                           */
/* -------------------------------------------------------------------------- */

function buildBrief(
  record: OpportunityRecord,
  org: OpportunityOrganisationProfile,
): OpportunityBrief {
  const noun = TYPE_NOUN[record.type];
  const focus = org.focus ? `: ${org.focus.toLowerCase()}` : '';
  const firstSkill = record.skills[0]?.toLowerCase() ?? 'design';
  const secondSkill = record.skills[1]?.toLowerCase() ?? 'sample development';
  const summary = `The public creative brief for ${record.title}, setting out what ${record.organisation} is looking for, the work expected and how the finished pieces will be credited.`;
  const paragraphs: readonly [string, string, string] = [
    `${record.organisation} is opening this ${noun} to designers ready to work on ${record.title.toLowerCase()} in a ${record.workMode.toLowerCase()} setting. ${record.description}`,
    `${record.organisation}’s creative world is rooted in ${org.specialisation.toLowerCase()}${focus}. Expect the work to be judged on how clearly your point of view answers ${record.seekingFor.toLowerCase()} while staying true to the ${record.organisation} codes.`,
    `The engagement runs as a ${record.commitment.toLowerCase()} and closes on ${record.closes}. Shortlisted designers are reviewed by the ${record.organisation} team, with scope, milestones and terms confirmed in writing before kick-off.`,
  ];
  const objectives: readonly [string, string, string] = [
    `Translate ${record.seekingFor.toLowerCase()} into a clear, ${record.type === 'Internships' ? 'mentored studio contribution' : 'production-ready design response'}`,
    `Bring strength in ${firstSkill} and ${secondSkill} to every stage of the work`,
    `Deliver the agreed outcomes on the ${record.commitment.toLowerCase()} timeline and document them for attribution`,
  ];
  const focusAreas = Array.from(
    new Set([...record.skills, org.specialisation]),
  );
  const keywords = Array.from(
    new Set([
      record.type,
      record.workMode,
      record.city,
      org.specialisation,
      firstSkill,
      secondSkill,
    ]),
  );

  return { summary, paragraphs, objectives, focusAreas, keywords };
}

function buildSpecialisations(
  record: OpportunityRecord,
  org: OpportunityOrganisationProfile,
): readonly OpportunitySpecialisation[] {
  const entries: OpportunitySpecialisation[] = record.skills.map(
    (skill, index) => ({
      title: skill,
      level: index < 2 ? 'Core' : 'Supporting',
      description:
        index === 0
          ? `The lead discipline for this brief: show finished work in ${skill.toLowerCase()} in your portfolio.`
          : index === 1
            ? `Expected throughout the ${record.commitment.toLowerCase()} engagement, from first concepts to final review.`
            : `A complementary craft that will strengthen your application for this ${TYPE_NOUN[record.type]}.`,
    }),
  );

  if (
    !entries.some(
      (entry) => entry.title.toLowerCase() === org.specialisation.toLowerCase(),
    )
  ) {
    entries.push({
      title: org.specialisation,
      level: 'Supporting',
      description: `Familiarity with ${org.specialisation.toLowerCase()} helps you align with ${record.organisation}'s house codes.`,
    });
  }

  return entries;
}

function buildEligibility(
  record: OpportunityRecord,
): readonly OpportunityEligibilityCriterion[] {
  const careerStage: Record<OpportunityType, OpportunityEligibilityCriterion> =
    {
      'Paid Design Projects': {
        label: 'Career stage',
        detail:
          'Independent designers or small studios with a developed portfolio and experience taking a project from first sketch to finished sample.',
      },
      'Freelance Opportunities': {
        label: 'Career stage',
        detail:
          'Designers with an established freelance or studio practice and a portfolio of self-directed work.',
      },
      'Full-Time Positions': {
        label: 'Career stage',
        detail:
          'Designers with professional studio experience and a body of work that shows collection-level thinking.',
      },
      Internships: {
        label: 'Career stage',
        detail: `${record.seekingFor}: currently studying or graduated within the last two years.`,
      },
      'Design Commissions': {
        label: 'Career stage',
        detail:
          'Independent designers and makers with a distinct material or silhouette point of view and commissioned work experience.',
      },
    };

  const locationDetail: Record<OpportunityWorkMode, string> = {
    Remote: `Open to remote applicants; you should be able to overlap with ${record.city} working hours for reviews.`,
    Hybrid: `Based in or able to travel to ${record.city}, ${record.country} for studio days.`,
    'On-site': `Based in ${record.city}, ${record.country} and able to work on-site with the team.`,
  };

  return [
    careerStage[record.type],
    {
      label: 'Location & work mode',
      detail: locationDetail[record.workMode],
    },
    {
      label: 'Portfolio',
      detail: `A public Adorzia portfolio or equivalent body of work showing ${record.skills[0]?.toLowerCase() ?? 'relevant design work'}.`,
    },
    {
      label: 'Availability',
      detail: `Available for the full ${record.commitment.toLowerCase()} from the agreed start date.`,
    },
    {
      label: 'Application',
      detail: `Apply through Designer Studio before ${record.closes}, including a short note on how you would approach ${record.seekingFor.toLowerCase()}.`,
    },
  ];
}

function buildDeliverables(
  record: OpportunityRecord,
): readonly OpportunityDeliverable[] {
  const primarySkill = record.skills[0]?.toLowerCase() ?? 'design';
  const secondSkill = record.skills[1]?.toLowerCase() ?? 'sample development';
  const thirdSkill = record.skills[2]?.toLowerCase() ?? 'material research';

  const rawByType: Record<
    OpportunityType,
    readonly { title: string; stage: string; description: string }[]
  > = {
    'Paid Design Projects': [
      {
        title: 'Research & material study',
        stage: 'Weeks 1–2',
        description: `A moodboard and material direction grounded in ${record.seekingFor.toLowerCase()}.`,
      },
      {
        title: 'Sketch range & technical flats',
        stage: 'Weeks 3–5',
        description: `A considered range of sketches with technical flats covering ${primarySkill}.`,
      },
      {
        title: 'Toile & sample development',
        stage: 'Weeks 6–9',
        description: `Toiles and samples developed through fittings and atelier review, supported by ${secondSkill}.`,
      },
      {
        title: 'Final capsule handover',
        stage: 'Weeks 10–12',
        description: `Production-ready designs, specification pack and final presentation to ${record.organisation}.`,
      },
    ],
    'Freelance Opportunities': [
      {
        title: 'Concept research',
        stage: 'Weeks 1–2',
        description: `A focused research pack bringing ${record.seekingFor.toLowerCase()} into the brief.`,
      },
      {
        title: 'Technical flats & specs',
        stage: 'Weeks 3–6',
        description: `Detailed flats and measurement specs for the agreed styles, covering ${secondSkill}.`,
      },
      {
        title: 'Sample review',
        stage: 'Weeks 7–10',
        description: `Sample feedback and corrections prepared with ${thirdSkill}.`,
      },
      {
        title: 'Handover pack',
        stage: 'Weeks 11–12',
        description: `Final files, fit notes and a short handover session with the ${record.organisation} team.`,
      },
    ],
    'Full-Time Positions': [
      {
        title: 'Seasonal concept direction',
        stage: 'Each season',
        description: `Research, moodboards and design direction shaped around ${record.seekingFor.toLowerCase()}.`,
      },
      {
        title: 'Collection development',
        stage: 'Ongoing',
        description: `Sketch ranges, technical flats and colourways developed with ${primarySkill}.`,
      },
      {
        title: 'Fittings & sample reviews',
        stage: 'Ongoing',
        description: `Atelier fittings and sample reviews supported by ${secondSkill}.`,
      },
      {
        title: 'Collection delivery',
        stage: 'Seasonal',
        description:
          'Approved designs, lookbook notes and final handover for production.',
      },
    ],
    Internships: (() => {
      const [stage1, stage2, stage3, stage4] = internshipStages(
        internshipMonths(record),
      );
      return [
        {
          title: 'Research dossier',
          stage: stage1,
          description: `A curated research dossier supporting an upcoming ${record.organisation} release, built with ${thirdSkill}.`,
        },
        {
          title: 'Sketch & flat support',
          stage: stage2,
          description: `Sketch and technical flat support for the design team, covering ${primarySkill}.`,
        },
        {
          title: 'Atelier sample support',
          stage: stage3,
          description: `Hands-on support through fittings and sample development, including ${secondSkill}.`,
        },
        {
          title: 'Final project presentation',
          stage: stage4,
          description:
            'A final studio project presented to the design team with mentor feedback.',
        },
      ];
    })(),
    'Design Commissions': [
      {
        title: 'Concept proposal',
        stage: 'Weeks 1–2',
        description: `A visual direction and short proposal answering ${record.seekingFor.toLowerCase()}.`,
      },
      {
        title: 'Material & process tests',
        stage: 'Weeks 3–4',
        description: `Material studies and samples exploring ${secondSkill} and ${thirdSkill}.`,
      },
      {
        title: 'Final commissioned work',
        stage: 'Weeks 5–7',
        description: `The finished piece or series created with ${primarySkill} and approved by ${record.organisation}.`,
      },
      {
        title: 'Documentation pack',
        stage: 'Week 8',
        description:
          'Process notes, material details and images for the Digital Design Passport record.',
      },
    ],
  };

  return rawByType[record.type].map((item, index) => ({
    number: String(index + 1).padStart(2, '0'),
    ...item,
  }));
}

function buildCompensation(record: OpportunityRecord): OpportunityCompensation {
  const bands: Record<
    OpportunityType,
    {
      band: string;
      structure: string;
      schedule: readonly string[];
      includes: readonly string[];
    }
  > = {
    'Paid Design Projects': {
      band: '$4,500 – $7,500 total project fee',
      structure:
        'Fixed project fee, agreed before kick-off and paid against milestones.',
      schedule: [
        '40% on project start',
        '30% at midpoint review',
        '30% on final handover',
      ],
      includes: [
        'Materials and toile allowance',
        'Fittings and atelier access',
      ],
    },
    'Freelance Opportunities': {
      band: '$420 – $620 per day',
      structure: 'Day rate invoiced every two weeks against approved days.',
      schedule: ['Invoice every two weeks', 'Final invoice on handover'],
      includes: [
        'Remote working setup',
        'Pre-agreed travel costs for studio visits',
      ],
    },
    'Full-Time Positions': {
      band: '$68,000 – $92,000 annual salary',
      structure: 'Annual salary paid monthly, reviewed after probation.',
      schedule: ['Monthly salary', 'Annual performance review'],
      includes: ['Paid annual leave', 'Seasonal collection bonus'],
    },
    Internships: {
      band: '$1,200 – $1,800 monthly stipend',
      structure: 'Paid monthly stipend for the full placement.',
      schedule: ['Paid monthly on the last working day'],
      includes: ['Mentorship from the design team', 'Travel allowance'],
    },
    'Design Commissions': {
      band: '$2,500 – $4,500 fixed commission fee',
      structure: 'Fixed fee agreed on approval of the commission proposal.',
      schedule: ['50% on commission approval', '50% on delivery'],
      includes: [
        'Material budget agreed separately',
        'Credit on the finished piece',
      ],
    },
  };

  const selected = bands[record.type];

  return {
    headline: record.compensation,
    band: selected.band,
    structure: selected.structure,
    schedule: selected.schedule,
    includes: selected.includes,
    note: 'Figures are indicative bands for this brief; the final amount is confirmed in the written offer or agreement.',
  };
}

function buildContract(record: OpportunityRecord): OpportunityContract {
  const contractByType: Record<
    OpportunityType,
    { type: string; structure: string; terms: readonly string[] }
  > = {
    'Paid Design Projects': {
      type: 'Project contract',
      structure: 'Fixed-scope project agreement',
      terms: [
        'Engagement runs for the agreed project duration from the confirmed start date.',
        `Work is reviewed with the ${record.organisation} team on a ${record.workMode.toLowerCase()} basis.`,
        'Milestones and payments are signed off through Designer Studio.',
        'Either party may end the engagement with two weeks’ written notice.',
      ],
    },
    'Freelance Opportunities': {
      type: 'Freelance contract',
      structure: 'Day-rate engagement',
      terms: [
        `Engagement runs for the agreed freelance period on a ${record.workMode.toLowerCase()} basis.`,
        'Days are agreed in advance and approved through Designer Studio.',
        'Invoices are submitted every two weeks with a short progress note.',
        'Either party may end the engagement with two weeks’ written notice.',
      ],
    },
    'Full-Time Positions': {
      type: 'Permanent employment contract',
      structure: 'Full-time role',
      terms: [
        `Permanent contract based in ${record.city}, ${record.country} on a ${record.workMode.toLowerCase()} pattern.`,
        'A three-month probation period applies, with a review before confirmation.',
        'Salary is paid monthly and reviewed annually.',
        'Notice period and benefits follow local employment law and the written offer.',
      ],
    },
    Internships: {
      type: 'Internship agreement',
      structure: 'Fixed-term learning placement',
      terms: [
        `Paid ${record.commitment.toLowerCase()} with a named mentor from the ${record.organisation} team.`,
        'Work is reviewed through monthly check-ins and a final presentation.',
        `The placement runs on a ${record.workMode.toLowerCase()} pattern from the agreed start date.`,
        'Either party may end the placement with two weeks’ written notice.',
      ],
    },
    'Design Commissions': {
      type: 'Commission agreement',
      structure: 'Fixed-fee one-off commission',
      terms: [
        'Commission scope, fee and delivery date are confirmed in the written agreement.',
        'The commission is delivered in stages with approval points at each milestone.',
        'Materials are agreed separately from the commission fee.',
        'Delivery is recorded with a Digital Design Passport and attribution credit.',
      ],
    },
  };

  const selected = contractByType[record.type];

  return {
    type: selected.type,
    structure: selected.structure,
    summary: `How the ${record.type.toLowerCase()} engagement with ${record.organisation} is set up, from working pattern to review points.`,
    facts: [
      { label: 'Contract type', value: selected.type },
      { label: 'Engagement model', value: selected.structure },
      { label: 'Commitment', value: record.commitment },
      { label: 'Work mode', value: record.workMode },
      { label: 'Location', value: `${record.city}, ${record.country}` },
    ],
    terms: selected.terms,
  };
}

function buildTimeline(
  record: OpportunityRecord,
): readonly OpportunityTimelineEntry[] {
  const posted: OpportunityTimelineEntry = {
    label: 'Brief posted',
    date: record.posted,
    detail: 'Published on the Adorzia open opportunities board.',
  };
  const deadline: OpportunityTimelineEntry = {
    label: 'Application deadline',
    date: record.closes,
    detail: `Applications close through Designer Studio${record.status === 'Closing soon' ? '. This brief is closing soon.' : '.'}`,
  };
  const reviewDate = addDays(record.closesIso, 7);
  const reviewDetail =
    record.type === 'Design Commissions'
      ? `The ${record.organisation} team reviews proposals and confirms scope with the selected designer.`
      : `The ${record.organisation} team reviews applications and invites shortlisted designers to a ${record.workMode === 'Remote' ? 'video' : 'studio'} conversation.`;

  if (record.type === 'Full-Time Positions') {
    const startIso = addDays(record.closesIso, 14);
    return [
      posted,
      deadline,
      {
        label: 'Interviews & offer',
        date: formatOpportunityDate(reviewDate),
        detail: reviewDetail,
      },
      {
        label: 'Start date',
        date: formatOpportunityDate(startIso),
        detail:
          'The successful designer joins the team on the agreed start date.',
      },
      {
        label: 'End of probation',
        date: formatOpportunityDate(addDays(startIso, 90)),
        detail:
          'First review point and confirmation of the permanent contract.',
      },
    ];
  }

  const reviewLabel: Record<
    Exclude<OpportunityType, 'Full-Time Positions'>,
    string
  > = {
    'Paid Design Projects': 'Shortlist & interviews',
    'Freelance Opportunities': 'Shortlist & interviews',
    Internships: 'Shortlist & interviews',
    'Design Commissions': 'Proposal review',
  };
  const deliveryLabel: Record<
    Exclude<OpportunityType, 'Full-Time Positions'>,
    string
  > = {
    'Paid Design Projects': 'Capsule handover',
    'Freelance Opportunities': 'Final handover',
    Internships: 'Internship completion',
    'Design Commissions': 'Commission delivery',
  };
  const kickoffIso = addDays(record.closesIso, 14);
  const deliveryIso = addDays(kickoffIso, projectDurationDays(record));

  return [
    posted,
    deadline,
    {
      label: reviewLabel[record.type],
      date: formatOpportunityDate(reviewDate),
      detail: reviewDetail,
    },
    {
      label: 'Kick-off',
      date: formatOpportunityDate(kickoffIso),
      detail:
        'Scope, milestones and payment schedule confirmed in writing before work begins.',
    },
    {
      label: deliveryLabel[record.type],
      date: formatOpportunityDate(deliveryIso),
      detail:
        record.type === 'Internships'
          ? 'Final presentation, mentor review and internship completion record.'
          : 'Final handover, credit confirmation and Digital Design Passport record.',
    },
  ];
}

function buildDeadline(record: OpportunityRecord): OpportunityDeadline {
  const closingSoon = record.status === 'Closing soon';

  return {
    date: record.closes,
    iso: record.closesIso,
    status: record.status,
    summary: `Applications for ${record.title} close on ${record.closes}. ${closingSoon ? 'This brief is closing soon, so apply as early as possible.' : 'Applications are reviewed after the deadline.'}`,
    reviewNote:
      'Shortlisted designers are contacted within 7 days of the closing date.',
    steps: [
      `Submit your application in Designer Studio before the end of ${record.closes}.`,
      `Include your portfolio and a short note on your approach to ${record.seekingFor.toLowerCase()}.`,
      'Make sure your Adorzia profile and contact details are up to date.',
      `Shortlisted designers are invited to a ${record.workMode === 'Remote' ? 'remote' : 'studio'} review within 7 days of the deadline.`,
    ],
    facts: [
      { label: 'Posted', value: record.posted },
      { label: 'Deadline', value: record.closes },
      { label: 'Status', value: record.status },
      { label: 'Review period', value: 'Within 7 days of closing' },
    ],
  };
}

function buildAttribution(
  record: OpportunityRecord,
): OpportunityAttributionTerms {
  return {
    summary: `Design attribution for ${record.title} is recorded publicly on Adorzia so your contribution stays attached to the work.`,
    creditLine: `${record.organisation} × {Designer name} · ${record.title}`,
    points: [
      {
        title: 'Named credit',
        detail: `You are credited by name on every finished piece, lookbook entry and campaign asset published for this ${TYPE_NOUN[record.type]}.`,
      },
      {
        title: 'Digital Design Passport',
        detail:
          'Each completed piece receives a Digital Design Passport recording your role, materials and creative contribution.',
      },
      {
        title: 'Portfolio rights',
        detail: `You may show the completed work in your Adorzia portfolio and personal case studies with a credit to ${record.organisation}.`,
      },
      {
        title: 'Corrections',
        detail:
          'If a credit is missed or misstated, attribution can be corrected through Adorzia’s public attribution review process.',
      },
    ],
    reportHref: '/report-attribution',
  };
}

function buildIntellectualProperty(
  record: OpportunityRecord,
): OpportunityIntellectualProperty {
  const ownershipByType: Record<OpportunityType, string> = {
    'Paid Design Projects': `The finished capsule designs and production-ready files transfer to ${record.organisation} on final payment, while you keep the right to credit and portfolio the work.`,
    'Freelance Opportunities': `Final deliverables are licensed exclusively to ${record.organisation} for production and promotion; you keep ownership of your pre-existing methods and unused concepts.`,
    'Full-Time Positions': `Work created in the role is owned by ${record.organisation} as work-for-hire; you keep the right to show released work in your portfolio.`,
    Internships: `Studio work produced during the placement belongs to ${record.organisation}; you may include finished pieces in your portfolio with credit.`,
    'Design Commissions': `The commissioned piece and its production files transfer to ${record.organisation} on delivery, while you retain credit and portfolio rights.`,
  };

  return {
    summary: `A clear starting point on who owns what for ${record.title}, and the rights you keep as the designer.`,
    ownership: ownershipByType[record.type],
    license:
      'You retain authorship credit and the right to feature the finished work in your portfolio unless a separate confidentiality period is agreed in writing.',
    points: [
      {
        title: 'Pre-existing work',
        detail:
          'Templates, techniques and work created before the engagement remain yours.',
      },
      {
        title: 'Brief materials',
        detail: `Reference packs, brand assets and house codes supplied by ${record.organisation} remain the property of ${record.organisation}.`,
      },
      {
        title: 'Third-party materials',
        detail:
          'Any licensed fonts, imagery or specialist components are cleared and credited before delivery.',
      },
      {
        title: 'Confidentiality',
        detail: `Unreleased designs stay confidential until ${record.organisation} publishes the work publicly.`,
      },
    ],
    disclaimer:
      'This is a plain-language summary for discovery; the final agreement signed in Designer Studio sets out the binding terms.',
  };
}

function buildApplication(record: OpportunityRecord): OpportunityApplication {
  return {
    summary: `Submit your application for ${record.title} through Designer Studio, where your portfolio, verified profile and application history live.`,
    applyHref: `${studioUrl}/opportunities?opportunity=${encodeURIComponent(record.slug)}`,
    studioHref: `${studioUrl}/opportunities`,
    profileHref: `${studioUrl}/profile`,
    steps: [
      {
        number: '01',
        title: 'Open Designer Studio',
        detail: `Sign in to your Designer Studio account and open the ${record.title} brief.`,
      },
      {
        number: '02',
        title: 'Attach your portfolio',
        detail: `Select the work that best shows ${record.skills.join(', ').toLowerCase()}.`,
      },
      {
        number: '03',
        title: 'Add your approach',
        detail: `Share a short note on how you would answer ${record.seekingFor.toLowerCase()} for ${record.organisation}.`,
      },
      {
        number: '04',
        title: 'Submit before the deadline',
        detail: `Send your application before ${record.closes}. You can track responses in Designer Studio.`,
      },
    ],
    checklist: [
      'A complete Adorzia designer profile',
      'A portfolio with work relevant to the brief',
      'A short note on your approach and availability',
      `Availability for a ${record.commitment.toLowerCase()}`,
    ],
    note: 'Applications are managed in Designer Studio: discovery keeps the brief and its terms public.',
  };
}

/* -------------------------------------------------------------------------- */
/* Profile assembly                                                           */
/* -------------------------------------------------------------------------- */

export function getSimilarOpportunities(
  record: OpportunityRecord,
  limit = 3,
): OpportunityRecord[] {
  return [...OPPORTUNITY_DIRECTORY]
    .filter((item) => item.slug !== record.slug)
    .sort((a, b) => {
      const score = (item: OpportunityRecord) =>
        Number(item.type === record.type) * 4 +
        Number(item.organisationSlug === record.organisationSlug) * 3 +
        Number(item.workMode === record.workMode) * 2 +
        Number(item.city === record.city) * 2 +
        Number(item.remote === record.remote) +
        item.skills.filter((skill) => record.skills.includes(skill)).length;

      return (
        score(b) - score(a) ||
        Number(b.featured) - Number(a.featured) ||
        a.title.localeCompare(b.title)
      );
    })
    .slice(0, limit);
}

function buildProfile(record: OpportunityRecord): OpportunityProfile {
  const organisationInfo = buildOrganisation(record);

  return {
    ...record,
    organisationInfo,
    brief: buildBrief(record, organisationInfo),
    specialisations: buildSpecialisations(record, organisationInfo),
    eligibility: buildEligibility(record),
    deliverables: buildDeliverables(record),
    compensationDetails: buildCompensation(record),
    contract: buildContract(record),
    timeline: buildTimeline(record),
    applicationDeadline: buildDeadline(record),
    attribution: buildAttribution(record),
    intellectualProperty: buildIntellectualProperty(record),
    application: buildApplication(record),
    similar: getSimilarOpportunities(record),
    shareUrl: `https://adorzia.com/opportunities/${record.slug}`,
  };
}

export function getOpportunityProfile(slug: string): OpportunityProfile | null {
  const record = getOpportunityBySlug(slug);
  if (!record) return null;
  return buildProfile(record);
}
