import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  getOpportunityProfile,
  getSimilarOpportunities,
} from '../src/data/opportunityProfiles';
import {
  OPPORTUNITY_DIRECTORY,
  getOpportunityBySlug,
  type OpportunityType,
} from '../src/data/opportunities';
import { OpportunityDetailPage } from '../src/pages/OpportunityDetailPage';

const SAMPLE_SLUG = 'vela-studio-ready-to-wear-capsule-design-project';
const profile = getOpportunityProfile(SAMPLE_SLUG);
const html = renderToStaticMarkup(<OpportunityDetailPage slug={SAMPLE_SLUG} />);

const SECTION_IDS = [
  'opportunity-detail-hero-heading',
  'brand-information-heading',
  'public-creative-brief-heading',
  'required-specialization-heading',
  'eligibility-criteria-heading',
  'deliverables-heading',
  'compensation-heading',
  'contract-type-heading',
  'project-timeline-heading',
  'application-deadline-heading',
  'design-attribution-terms-heading',
  'intellectual-property-terms-heading',
  'apply-via-designer-studio-heading',
  'similar-opportunities-heading',
] as const;

const SECTION_HEADINGS: readonly [string, string][] = [
  ['opportunity-detail-hero-heading', 'Ready-to-Wear Capsule Design Project'],
  ['brand-information-heading', 'Brand Information'],
  ['public-creative-brief-heading', 'Public Creative Brief'],
  ['required-specialization-heading', 'Required Specialization'],
  ['eligibility-criteria-heading', 'Eligibility Criteria'],
  ['deliverables-heading', 'Deliverables'],
  ['compensation-heading', 'Compensation'],
  ['contract-type-heading', 'Contract Type'],
  ['project-timeline-heading', 'Project Timeline'],
  ['application-deadline-heading', 'Application Deadline'],
  ['design-attribution-terms-heading', 'Design Attribution Terms'],
  ['intellectual-property-terms-heading', 'Intellectual Property Terms'],
  ['apply-via-designer-studio-heading', 'Apply via Designer Studio'],
  ['similar-opportunities-heading', 'Similar Opportunities'],
];

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function renderAtPath(pathname: string, search = '') {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { pathname, search } },
  });

  try {
    return renderToStaticMarkup(<App />);
  } finally {
    if (descriptor) {
      Object.defineProperty(globalThis, 'window', descriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  }
}

function firstOfType(type: OpportunityType) {
  const record = OPPORTUNITY_DIRECTORY.find((item) => item.type === type);
  expect(record, type).toBeDefined();
  if (!record) {
    throw new Error(`Missing opportunity type: ${type}`);
  }
  return record;
}

describe('Public Opportunity Detail page', () => {
  it('builds a full profile for every opportunity', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(profile.title).toBe('Ready-to-Wear Capsule Design Project');
    expect(profile.organisationInfo.name).toBe('Vela Studio');
    expect(profile.organisationInfo.kind).toBe('Brand');
    expect(profile.organisationInfo.kindLabel).toBe('Fashion House');
    expect(profile.organisationInfo.href).toBe('/brands/vela-studio');
    expect(profile.organisationInfo.profileCta).toBe('View brand profile');
    expect(profile.organisationInfo.verified).toBe(true);
    expect(profile.organisationInfo.stats).toHaveLength(4);
    expect(profile.organisationInfo.focus.length).toBeGreaterThan(0);

    expect(profile.brief.paragraphs).toHaveLength(3);
    expect(profile.brief.objectives).toHaveLength(3);
    expect(profile.brief.focusAreas.length).toBeGreaterThanOrEqual(3);
    expect(profile.brief.keywords.length).toBeGreaterThanOrEqual(4);

    expect(profile.specialisations.length).toBeGreaterThanOrEqual(
      profile.skills.length,
    );
    expect(profile.specialisations[0]?.level).toBe('Core');
    expect(
      profile.specialisations.some((item) => item.level === 'Supporting'),
    ).toBe(true);
    expect(profile.eligibility).toHaveLength(5);
    expect(profile.deliverables).toHaveLength(4);
    expect(profile.deliverables.map((item) => item.number)).toEqual([
      '01',
      '02',
      '03',
      '04',
    ]);

    expect(profile.compensationDetails.headline).toBe(profile.compensation);
    expect(profile.compensationDetails.band).toContain('total project fee');
    expect(profile.compensationDetails.schedule.length).toBeGreaterThan(0);
    expect(profile.compensationDetails.includes.length).toBeGreaterThan(0);
    expect(profile.compensationDetails.note.length).toBeGreaterThan(0);

    expect(profile.contract.type).toBe('Project contract');
    expect(profile.contract.structure).toBe('Fixed-scope project agreement');
    expect(profile.contract.facts).toHaveLength(5);
    expect(profile.contract.terms).toHaveLength(4);

    expect(profile.timeline).toHaveLength(5);
    expect(profile.timeline.map((entry) => entry.label)).toEqual([
      'Brief posted',
      'Application deadline',
      'Shortlist & interviews',
      'Kick-off',
      'Capsule handover',
    ]);

    expect(profile.applicationDeadline.iso).toBe(profile.closesIso);
    expect(profile.applicationDeadline.date).toBe(profile.closes);
    expect(profile.applicationDeadline.steps).toHaveLength(4);
    expect(profile.applicationDeadline.facts).toHaveLength(4);

    expect(profile.attribution.points).toHaveLength(4);
    expect(profile.attribution.creditLine).toBe(
      `Vela Studio × {Designer name} · ${profile.title}`,
    );
    expect(profile.attribution.reportHref).toBe('/report-attribution');

    expect(profile.intellectualProperty.points).toHaveLength(4);
    expect(profile.intellectualProperty.ownership.length).toBeGreaterThan(0);
    expect(profile.intellectualProperty.license.length).toBeGreaterThan(0);
    expect(profile.intellectualProperty.disclaimer.length).toBeGreaterThan(0);

    expect(profile.application.steps).toHaveLength(4);
    expect(profile.application.checklist).toHaveLength(4);
    expect(profile.application.applyHref).toBe(
      `${profile.application.studioHref}?opportunity=${encodeURIComponent(profile.slug)}`,
    );
    expect(profile.application.profileHref.endsWith('/profile')).toBe(true);

    expect(profile.similar).toHaveLength(3);
    expect(profile.similar.every((item) => item.slug !== profile.slug)).toBe(
      true,
    );
    expect(profile.similar.map((item) => item.slug)).toEqual(
      getSimilarOpportunities(profile).map((item) => item.slug),
    );
    expect(profile.shareUrl).toBe(
      `https://adorzia.com/opportunities/${SAMPLE_SLUG}`,
    );
    expect(getOpportunityProfile(` ${SAMPLE_SLUG.toUpperCase()} `)?.slug).toBe(
      SAMPLE_SLUG,
    );
    expect(getOpportunityProfile('not-an-opportunity')).toBeNull();

    for (const record of OPPORTUNITY_DIRECTORY) {
      const built = getOpportunityProfile(record.slug);
      expect(built, record.slug).not.toBeNull();
      if (!built) continue;

      expect(built.organisationInfo.name, record.slug).toBe(
        record.organisation,
      );
      expect(built.organisationInfo.kind, record.slug).toBe(
        record.organisationKind,
      );
      expect(built.organisationInfo.href, record.slug).toBe(
        record.organisationHref,
      );
      expect(built.brief.paragraphs.length, record.slug).toBe(3);
      expect(built.brief.objectives.length, record.slug).toBe(3);
      expect(built.specialisations.length, record.slug).toBeGreaterThanOrEqual(
        3,
      );
      expect(built.eligibility.length, record.slug).toBe(5);
      expect(built.deliverables.length, record.slug).toBe(4);
      expect(built.contract.facts.length, record.slug).toBe(5);
      expect(built.timeline.length, record.slug).toBe(5);
      expect(built.applicationDeadline.steps.length, record.slug).toBe(4);
      expect(built.attribution.points.length, record.slug).toBe(4);
      expect(built.intellectualProperty.points.length, record.slug).toBe(4);
      expect(built.application.steps.length, record.slug).toBe(4);
      expect(built.similar.length, record.slug).toBe(3);
      expect(
        built.similar.some((item) => item.slug === record.slug),
        record.slug,
      ).toBe(false);
      for (const entry of built.timeline) {
        expect(entry.label, record.slug).toBeTruthy();
        expect(entry.date, record.slug).toBeTruthy();
        expect(entry.detail, record.slug).toBeTruthy();
      }
      if (record.organisationKind === 'Independent studio') {
        expect(built.organisationInfo.kindLabel, record.slug).toBe(
          'Independent Studio',
        );
        expect(built.organisationInfo.profileCta, record.slug).toBe(
          'View studio profile',
        );
      } else {
        expect(built.organisationInfo.kindLabel, record.slug).toBe(
          'Fashion House',
        );
        expect(built.organisationInfo.profileCta, record.slug).toBe(
          'View brand profile',
        );
      }
    }
  });

  it('renders the hero and all thirteen sections in order', () => {
    let previousIndex = -1;
    for (const [id, heading] of SECTION_HEADINGS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      const headingEnd = html.indexOf('</h', index);
      expect(headingEnd, id).toBeGreaterThan(index);
      expect(html.slice(index, headingEnd), id).toContain(heading);
      previousIndex = index;
    }
    expect(SECTION_IDS).toHaveLength(14);
  });

  it('renders the project title hero with key facts and actions', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain('Project Title');
    expect(html).toContain(escapeHtml(profile.title));
    expect(html).toContain(escapeHtml(profile.description));
    expect(html).toContain('All Opportunities');
    expect(html).toContain('href="/opportunities"');
    expect(html).toContain('Read the Creative Brief');
    expect(html).toContain('href="#public-creative-brief"');
    expect(html).toContain('href="#apply-via-designer-studio"');

    for (const label of [
      'Compensation',
      'Contract type',
      'Application deadline',
      'Commitment',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(escapeHtml(profile.compensation));
    expect(html).toContain(escapeHtml(profile.contract.type));
    expect(html).toContain(escapeHtml(profile.closes));
    expect(html).toContain(escapeHtml(profile.commitment));
    expect(html).toContain(escapeHtml(profile.status));
    expect(html).toContain(escapeHtml(profile.type));
    expect(html).toContain(escapeHtml(profile.workMode));
    expect(html).toContain('Featured opportunity');
    expect(html).toContain('Verified employer');
  });

  it('renders brand information with organisation profile link and stats', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;
    const org = profile.organisationInfo;

    expect(html).toContain('id="brand-information"');
    expect(html).toContain('Brand Information');
    expect(html).toContain(escapeHtml(org.name));
    expect(html).toContain(escapeHtml(org.kindLabel));
    expect(html).toContain(escapeHtml(org.bio));
    expect(html).toContain(escapeHtml(org.specialisation));
    expect(html).toContain(escapeHtml(org.since));
    expect(html).toContain(escapeHtml(org.tagline));
    expect(html).toContain(escapeHtml(org.focus));
    expect(html).toContain(escapeHtml(org.profileCta));
    expect(html).toContain(`href="${org.href}"`);
    expect(html).toContain('href="/brands"');
    expect(html).toContain('Explore Brands');
    for (const stat of org.stats) {
      expect(html).toContain(escapeHtml(stat.label));
      expect(html).toContain(escapeHtml(stat.value));
    }
    if (org.website) {
      expect(html).toContain(`href="${org.website}"`);
    }
  });

  it('renders the public creative brief, objectives and glance facts', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;
    const { brief } = profile;

    expect(html).toContain('id="public-creative-brief"');
    expect(html).toContain('Public Creative Brief');
    expect(html).toContain(escapeHtml(brief.summary));
    expect(html).toContain('Creative objectives');
    for (const paragraph of brief.paragraphs) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    for (const objective of brief.objectives) {
      expect(html).toContain(escapeHtml(objective));
    }
    for (const area of brief.focusAreas) {
      expect(html).toContain(escapeHtml(area));
    }
    for (const keyword of brief.keywords) {
      expect(html).toContain(escapeHtml(keyword));
    }
    expect(html).toContain('Focus areas');
    expect(html).toContain('Keywords');
    expect(html).toContain('Brief at a Glance');
    for (const label of [
      'Opportunity type',
      'Work mode',
      'Posted',
      'Application deadline',
    ]) {
      expect(html).toContain(label);
    }
  });

  it('renders required specialization, eligibility criteria and deliverables', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain('id="required-specialization"');
    expect(html).toContain('Required Specialization');
    for (const specialisation of profile.specialisations) {
      expect(html).toContain(escapeHtml(specialisation.title));
      expect(html).toContain(escapeHtml(specialisation.level));
      expect(html).toContain(escapeHtml(specialisation.description));
    }

    expect(html).toContain('id="eligibility-criteria"');
    expect(html).toContain('Eligibility Criteria');
    for (const criterion of profile.eligibility) {
      expect(html).toContain(escapeHtml(criterion.label));
      expect(html).toContain(escapeHtml(criterion.detail));
    }

    expect(html).toContain('id="deliverables"');
    expect(html).toContain('Deliverables');
    for (const deliverable of profile.deliverables) {
      expect(html).toContain(escapeHtml(deliverable.number));
      expect(html).toContain(escapeHtml(deliverable.stage));
      expect(html).toContain(escapeHtml(deliverable.title));
      expect(html).toContain(escapeHtml(deliverable.description));
    }
  });

  it('renders compensation and contract type details', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;
    const compensation = profile.compensationDetails;
    const contract = profile.contract;

    expect(html).toContain('id="compensation"');
    expect(html).toContain('Compensation');
    expect(html).toContain('Paid work, clearly stated');
    expect(html).toContain(escapeHtml(compensation.headline));
    expect(html).toContain(escapeHtml(compensation.band));
    expect(html).toContain(escapeHtml(compensation.structure));
    expect(html).toContain(escapeHtml(compensation.note));
    expect(html).toContain('Payment schedule');
    for (const item of compensation.schedule) {
      expect(html).toContain(escapeHtml(item));
    }
    for (const item of compensation.includes) {
      expect(html).toContain(escapeHtml(item));
    }

    expect(html).toContain('id="contract-type"');
    expect(html).toContain('Contract Type');
    expect(html).toContain(escapeHtml(contract.type));
    expect(html).toContain(escapeHtml(contract.structure));
    expect(html).toContain(escapeHtml(contract.summary));
    expect(html).toContain('Terms at a glance');
    for (const fact of contract.facts) {
      expect(html).toContain(escapeHtml(fact.label));
      expect(html).toContain(escapeHtml(fact.value));
    }
    for (const term of contract.terms) {
      expect(html).toContain(escapeHtml(term));
    }
  });

  it('renders timeline, application deadline, attribution and IP terms', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;
    const deadline = profile.applicationDeadline;
    const attribution = profile.attribution;
    const ip = profile.intellectualProperty;

    expect(html).toContain('id="project-timeline"');
    expect(html).toContain('Project Timeline');
    for (const entry of profile.timeline) {
      expect(html).toContain(escapeHtml(entry.label));
      expect(html).toContain(escapeHtml(entry.date));
      expect(html).toContain(escapeHtml(entry.detail));
    }

    expect(html).toContain('id="application-deadline"');
    expect(html).toContain('Application Deadline');
    expect(html).toContain(escapeHtml(deadline.date));
    expect(html).toContain(escapeHtml(deadline.summary));
    expect(html).toContain(escapeHtml(deadline.reviewNote));
    expect(html).toContain(escapeHtml(deadline.status));
    for (const step of deadline.steps) {
      expect(html).toContain(escapeHtml(step));
    }
    for (const fact of deadline.facts) {
      expect(html).toContain(escapeHtml(fact.label));
      expect(html).toContain(escapeHtml(fact.value));
    }

    expect(html).toContain('id="design-attribution-terms"');
    expect(html).toContain('Design Attribution Terms');
    expect(html).toContain(escapeHtml(attribution.summary));
    expect(html).toContain(escapeHtml(attribution.creditLine));
    expect(html).toContain('Report an attribution issue');
    expect(html).toContain(`href="${attribution.reportHref}"`);
    for (const point of attribution.points) {
      expect(html).toContain(escapeHtml(point.title));
      expect(html).toContain(escapeHtml(point.detail));
    }

    expect(html).toContain('id="intellectual-property-terms"');
    expect(html).toContain('Intellectual Property Terms');
    expect(html).toContain(escapeHtml(ip.summary));
    expect(html).toContain(escapeHtml(ip.ownership));
    expect(html).toContain(escapeHtml(ip.license));
    expect(html).toContain(escapeHtml(ip.disclaimer));
    for (const point of ip.points) {
      expect(html).toContain(escapeHtml(point.title));
      expect(html).toContain(escapeHtml(point.detail));
    }
  });

  it('renders apply via Designer Studio and similar opportunities', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;
    const application = profile.application;

    expect(html).toContain('id="apply-via-designer-studio"');
    expect(html).toContain('Apply via Designer Studio');
    expect(html).toContain('Open Designer Studio');
    expect(html).toContain('Open Designer Studio Profile');
    expect(html).toContain(escapeHtml(application.summary));
    expect(html).toContain(escapeHtml(application.note));
    expect(html).toContain(`href="${application.applyHref}"`);
    expect(html).toContain(`href="${application.profileHref}"`);
    expect(html).toContain(`href="${application.studioHref}"`);
    for (const step of application.steps) {
      expect(html).toContain(escapeHtml(step.number));
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.detail));
    }
    for (const item of application.checklist) {
      expect(html).toContain(escapeHtml(item));
    }

    expect(html).toContain('id="similar-opportunities"');
    expect(html).toContain('Similar Opportunities');
    expect(html).toContain('Explore All Opportunities');
    expect(html).toContain('href="/opportunities"');
    expect(html).not.toContain(`href="/opportunities/${profile.slug}"`);
    for (const similar of profile.similar) {
      expect(html).toContain(escapeHtml(similar.title));
      expect(html).toContain(escapeHtml(similar.organisation));
      expect(html).toContain(`href="/opportunities/${similar.slug}"`);
    }
    expect(html).toContain('View opportunity');
  });

  it('labels independent studio opportunities and type-specific terms', () => {
    const studioRecord = OPPORTUNITY_DIRECTORY.find(
      (item) => item.organisationSlug === 'amara-okafor',
    );
    expect(studioRecord).toBeDefined();
    if (!studioRecord) return;

    const studioProfile = getOpportunityProfile(studioRecord.slug);
    expect(studioProfile?.organisationInfo.kindLabel).toBe(
      'Independent Studio',
    );
    expect(studioProfile?.organisationInfo.profileCta).toBe(
      'View studio profile',
    );
    const studioHtml = renderToStaticMarkup(
      <OpportunityDetailPage slug={studioRecord.slug} />,
    );
    expect(studioHtml).toContain('Independent Studio');
    expect(studioHtml).toContain('View studio profile');
    expect(studioHtml).toContain('Explore Designers');
    expect(studioHtml).toContain('href="/designers/amara-okafor"');
    expect(studioHtml).not.toContain('Fashion House');

    const typeExpectations: readonly {
      type: OpportunityType;
      contractType: string;
      band: string;
      timelineLabels: readonly string[];
    }[] = [
      {
        type: 'Paid Design Projects',
        contractType: 'Project contract',
        band: 'total project fee',
        timelineLabels: ['Shortlist & interviews', 'Capsule handover'],
      },
      {
        type: 'Freelance Opportunities',
        contractType: 'Freelance contract',
        band: 'per day',
        timelineLabels: ['Shortlist & interviews', 'Final handover'],
      },
      {
        type: 'Full-Time Positions',
        contractType: 'Permanent employment contract',
        band: 'annual salary',
        timelineLabels: [
          'Interviews & offer',
          'Start date',
          'End of probation',
        ],
      },
      {
        type: 'Internships',
        contractType: 'Internship agreement',
        band: 'monthly stipend',
        timelineLabels: ['Shortlist & interviews', 'Internship completion'],
      },
      {
        type: 'Design Commissions',
        contractType: 'Commission agreement',
        band: 'fixed commission fee',
        timelineLabels: ['Proposal review', 'Commission delivery'],
      },
    ];

    for (const expectation of typeExpectations) {
      const record = firstOfType(expectation.type);
      const built = getOpportunityProfile(record.slug);
      expect(built, record.slug).not.toBeNull();
      if (!built) continue;
      expect(built.contract.type, record.slug).toBe(expectation.contractType);
      expect(built.compensationDetails.band, record.slug).toContain(
        expectation.band,
      );
      for (const label of expectation.timelineLabels) {
        expect(
          built.timeline.map((entry) => entry.label),
          record.slug,
        ).toContain(label);
      }

      const rendered = renderToStaticMarkup(
        <OpportunityDetailPage slug={record.slug} />,
      );
      expect(rendered, record.slug).toContain(
        escapeHtml(expectation.contractType),
      );
      expect(rendered, record.slug).toContain('Project Timeline');
      expect(rendered, record.slug).toContain('Application Deadline');
    }
  });

  it('renders an explicit not-found state for unknown slugs', () => {
    const missingHtml = renderToStaticMarkup(
      <OpportunityDetailPage slug="unknown-opportunity" />,
    );
    expect(missingHtml).toContain('Opportunity Not Found');
    expect(missingHtml).toContain('unknown-opportunity');
    expect(missingHtml).toContain('Explore All Opportunities');
    expect(missingHtml).toContain('Back to Home');
    expect(missingHtml).toContain('href="/opportunities"');
    expect(missingHtml).toContain('href="/"');
    expect(missingHtml).not.toContain('Project Title');
  });

  it('routes /opportunities/:slug to the opportunity detail page', () => {
    const routeHtml = renderAtPath(`/opportunities/${SAMPLE_SLUG}`);
    expect(routeHtml).toContain('Project Title');
    expect(routeHtml).toContain('Brand Information');
    expect(routeHtml).toContain('Public Creative Brief');
    expect(routeHtml).toContain('Required Specialization');
    expect(routeHtml).toContain('Eligibility Criteria');
    expect(routeHtml).toContain('Deliverables');
    expect(routeHtml).toContain('Compensation');
    expect(routeHtml).toContain('Contract Type');
    expect(routeHtml).toContain('Project Timeline');
    expect(routeHtml).toContain('Application Deadline');
    expect(routeHtml).toContain('Design Attribution Terms');
    expect(routeHtml).toContain('Intellectual Property Terms');
    expect(routeHtml).toContain('Apply via Designer Studio');
    expect(routeHtml).toContain('Similar Opportunities');
    expect(routeHtml).not.toContain(
      'Where Designers Meet Their Next Opportunity.',
    );

    const missingHtml = renderAtPath('/opportunities/unknown-opportunity');
    expect(missingHtml).toContain('Opportunity Not Found');

    const listHtml = renderAtPath('/opportunities');
    expect(listHtml).toContain('Where Designers Meet Their Next Opportunity.');
    expect(listHtml).toContain('Opportunity Search');
    expect(listHtml).toContain('Featured Opportunities');
    expect(listHtml).not.toContain('id="opportunity-detail-hero-heading"');

    const filteredListHtml = renderAtPath(
      '/opportunities',
      '?type=Internships&remote=1',
    );
    expect(filteredListHtml).toContain(
      'Where Designers Meet Their Next Opportunity.',
    );
    expect(filteredListHtml).not.toContain(
      'id="opportunity-detail-hero-heading"',
    );

    const sample = getOpportunityBySlug(SAMPLE_SLUG);
    expect(sample?.slug).toBe(SAMPLE_SLUG);
  });
});
