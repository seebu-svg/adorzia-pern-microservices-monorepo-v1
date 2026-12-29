import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  BRAND_BENEFITS,
  BRAND_FAQS,
  BRAND_HOW_IT_WORKS,
  BRAND_LANDING_HERO,
  BRAND_PLANS_PRICING,
  BRAND_SIGN_IN,
  COLLECTION_ATTRIBUTION,
  CREATIVE_PROJECT_MANAGEMENT,
  COMMERCIAL_STYLEBOXES,
  DESIGNER_DISCOVERY,
  DIGITAL_DESIGN_PASSPORT_SERVICES,
  JOIN_AS_BRAND_CTA,
  QR_LABEL_INTEGRATION,
  TALENT_RECRUITMENT,
  brandJoinHref,
  brandSignInHref,
} from '../src/data/brandLanding';
import { BrandLandingPage } from '../src/pages/BrandLandingPage';

const html = renderToStaticMarkup(<BrandLandingPage />);

const SECTION_IDS = [
  'brand-hero-heading',
  'brand-benefits-heading',
  'designer-discovery-heading',
  'talent-recruitment-heading',
  'commercial-styleboxes-heading',
  'creative-project-management-heading',
  'collection-attribution-heading',
  'digital-design-passport-services-heading',
  'qr-label-integration-heading',
  'brand-plans-pricing-heading',
  'how-it-works-heading',
  'brand-faqs-heading',
  'join-as-brand-heading',
  'brand-sign-in-heading',
];

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function renderAtPath(pathname: string) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { pathname, search: '' } },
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

describe('Brand Landing data', () => {
  it('points registration and sign-in to the brand app', () => {
    expect(brandJoinHref).toMatch(/^https?:\/\//);
    expect(brandJoinHref.endsWith('/join')).toBe(true);
    expect(brandSignInHref).toMatch(/^https?:\/\//);
    expect(brandSignInHref.endsWith('/login')).toBe(true);
  });

  it('assembles hero, benefits, discovery and recruitment datasets', () => {
    expect(BRAND_LANDING_HERO.eyebrow).toBe('Join as Brand');
    expect(BRAND_LANDING_HERO.primaryHref).toBe(brandJoinHref);
    expect(BRAND_LANDING_HERO.secondaryHref).toBe(brandSignInHref);
    expect(BRAND_LANDING_HERO.destination).toBe('brand.adorzia.com');
    expect(BRAND_LANDING_HERO.note).toContain('brand.adorzia.com');
    expect(BRAND_LANDING_HERO.stats).toHaveLength(4);
    expect(
      BRAND_LANDING_HERO.stats.every(
        (stat) => stat.label.length > 0 && Number(stat.value) > 0,
      ),
    ).toBe(true);
    expect(BRAND_LANDING_HERO.preview.href).toBe(
      `/brands/${BRAND_LANDING_HERO.preview.slug}`,
    );
    expect(
      BRAND_LANDING_HERO.preview.collectionHref.startsWith('/collections/'),
    ).toBe(true);

    expect(BRAND_BENEFITS).toHaveLength(8);
    expect(BRAND_BENEFITS.map((benefit) => benefit.number)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
    ]);
    expect(BRAND_BENEFITS.map((benefit) => benefit.title)).toEqual([
      'Designer Discovery',
      'Talent Recruitment',
      'Commercial StyleBoxes',
      'Creative Project Management',
      'Collection Attribution',
      'Digital Design Passport Services',
      'QR Label Integration',
      'Brand Plans & Pricing',
    ]);
    expect(
      BRAND_BENEFITS.every((benefit) => benefit.href.startsWith('#')),
    ).toBe(true);

    expect(DESIGNER_DISCOVERY.stats).toHaveLength(4);
    expect(DESIGNER_DISCOVERY.designers).toHaveLength(4);
    expect(DESIGNER_DISCOVERY.highlights).toHaveLength(4);
    expect(
      DESIGNER_DISCOVERY.designers.every(
        (designer) => designer.href === `/designers/${designer.slug}`,
      ),
    ).toBe(true);
    expect(DESIGNER_DISCOVERY.primaryHref).toBe('/designers');
    expect(DESIGNER_DISCOVERY.secondaryHref).toBe('/designers/emerging-talent');

    expect(TALENT_RECRUITMENT.brands).toHaveLength(6);
    expect(
      TALENT_RECRUITMENT.brands.every(
        (brand) =>
          brand.href === `/brands/${brand.slug}` &&
          brand.seekingFor.length > 0 &&
          brand.place.length > 0,
      ),
    ).toBe(true);
    expect(TALENT_RECRUITMENT.highlights).toHaveLength(4);
    expect(TALENT_RECRUITMENT.secondaryHref).toBe(brandJoinHref);
  });

  it('assembles StyleBox, project, attribution, passport and QR datasets', () => {
    expect(COMMERCIAL_STYLEBOXES.items).toHaveLength(4);
    expect(COMMERCIAL_STYLEBOXES.steps).toHaveLength(3);
    expect(COMMERCIAL_STYLEBOXES.definition.length).toBeGreaterThan(0);
    expect(COMMERCIAL_STYLEBOXES.primaryHref).toBe('/styleboxes');

    expect(CREATIVE_PROJECT_MANAGEMENT.projects).toHaveLength(4);
    expect(CREATIVE_PROJECT_MANAGEMENT.features).toHaveLength(4);
    expect(
      CREATIVE_PROJECT_MANAGEMENT.projects.every(
        (project) => project.href === `/collaborations/${project.slug}`,
      ),
    ).toBe(true);
    expect(CREATIVE_PROJECT_MANAGEMENT.primaryHref).toBe('/collaborations');

    expect(COLLECTION_ATTRIBUTION.collaborations).toHaveLength(4);
    expect(COLLECTION_ATTRIBUTION.features).toHaveLength(4);
    expect(
      COLLECTION_ATTRIBUTION.collaborations.every(
        (collaboration) =>
          collaboration.brandHref.startsWith('/brands/') &&
          collaboration.designerHref.startsWith('/designers/'),
      ),
    ).toBe(true);

    expect(DIGITAL_DESIGN_PASSPORT_SERVICES.services).toHaveLength(4);
    expect(DIGITAL_DESIGN_PASSPORT_SERVICES.passport.id.length).toBeGreaterThan(
      0,
    );
    expect(
      DIGITAL_DESIGN_PASSPORT_SERVICES.passport.verifyHref.startsWith(
        '/verify',
      ),
    ).toBe(true);

    expect(QR_LABEL_INTEGRATION.features).toHaveLength(4);
    expect(QR_LABEL_INTEGRATION.steps).toHaveLength(3);
    expect(QR_LABEL_INTEGRATION.examplePassportId.length).toBeGreaterThan(0);
    expect(QR_LABEL_INTEGRATION.exampleVerifyHref.startsWith('/verify')).toBe(
      true,
    );
  });

  it('assembles plans, how it works, FAQs and closing CTA datasets', () => {
    expect(BRAND_PLANS_PRICING.plans).toHaveLength(3);
    expect(BRAND_PLANS_PRICING.plans.map((plan) => plan.id)).toEqual([
      'launch',
      'studio',
      'house',
    ]);
    expect(
      BRAND_PLANS_PRICING.plans.filter((plan) => plan.highlighted),
    ).toHaveLength(1);
    expect(
      BRAND_PLANS_PRICING.plans.every(
        (plan) =>
          plan.name.length > 0 &&
          plan.price.length > 0 &&
          plan.features.length > 0 &&
          plan.ctaHref.length > 0,
      ),
    ).toBe(true);

    expect(BRAND_HOW_IT_WORKS.steps).toHaveLength(4);
    expect(BRAND_HOW_IT_WORKS.checklist).toHaveLength(4);
    expect(BRAND_HOW_IT_WORKS.primaryHref).toBe(brandJoinHref);
    expect(BRAND_HOW_IT_WORKS.secondaryHref).toBe(brandSignInHref);

    expect(BRAND_FAQS.items).toHaveLength(8);
    expect(new Set(BRAND_FAQS.items.map((faq) => faq.id)).size).toBe(
      BRAND_FAQS.items.length,
    );
    expect(
      BRAND_FAQS.items.every(
        (faq) => faq.question.length > 0 && faq.answer.length > 0,
      ),
    ).toBe(true);

    expect(JOIN_AS_BRAND_CTA.title).toBe('Join as Brand');
    expect(JOIN_AS_BRAND_CTA.primaryHref).toBe(brandJoinHref);
    expect(JOIN_AS_BRAND_CTA.destination).toBe('brand.adorzia.com');
    expect(JOIN_AS_BRAND_CTA.note).toContain('brand.adorzia.com');
    expect(JOIN_AS_BRAND_CTA.highlights).toHaveLength(4);

    expect(BRAND_SIGN_IN.title).toBe('Brand Sign In');
    expect(BRAND_SIGN_IN.primaryHref).toBe(brandSignInHref);
    expect(BRAND_SIGN_IN.destination).toBe('brand.adorzia.com');
    expect(BRAND_SIGN_IN.note).toContain('brand.adorzia.com/login');
    expect(BRAND_SIGN_IN.highlights).toHaveLength(4);
  });
});

describe('Brand Landing page', () => {
  it('renders all fourteen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      BRAND_LANDING_HERO.title,
      'Brand Benefits',
      'Designer Discovery',
      'Talent Recruitment',
      'Commercial StyleBoxes',
      'Creative Project Management',
      'Collection Attribution',
      'Digital Design Passport Services',
      'QR Label Integration',
      'Brand Plans & Pricing',
      'How It Works',
      'FAQs',
      'Join as Brand',
      'Brand Sign In',
    ]) {
      expect(html).toContain(escapeHtml(heading));
    }
  });

  it('renders the hero and brand benefits', () => {
    const hero = BRAND_LANDING_HERO;
    expect(html).toContain(escapeHtml(hero.eyebrow));
    expect(html).toContain(escapeHtml(hero.description));
    expect(html).toContain(escapeHtml(hero.note));
    expect(html).toContain(`href="${hero.primaryHref}"`);
    expect(html).toContain(`href="${hero.secondaryHref}"`);
    for (const stat of hero.stats) {
      expect(html).toContain(escapeHtml(stat.label));
      expect(html).toContain(`>${escapeHtml(stat.value)}<`);
    }
    expect(html).toContain(escapeHtml(hero.preview.name));
    expect(html).toContain(escapeHtml(hero.preview.tagline));
    expect(html).toContain(escapeHtml(hero.preview.collectionName));
    expect(html).toContain(`href="${hero.preview.href}"`);
    expect(html).toContain(`href="${hero.preview.collectionHref}"`);

    for (const benefit of BRAND_BENEFITS) {
      expect(html).toContain(escapeHtml(benefit.number));
      expect(html).toContain(escapeHtml(benefit.title));
      expect(html).toContain(escapeHtml(benefit.description));
      expect(html).toContain(`href="${benefit.href}"`);
    }
  });

  it('renders designer discovery and talent recruitment', () => {
    const discovery = DESIGNER_DISCOVERY;
    expect(html).toContain(escapeHtml(discovery.description));
    expect(html).toContain(escapeHtml(discovery.note));
    for (const stat of discovery.stats) {
      expect(html).toContain(escapeHtml(stat.label));
      expect(html).toContain(`>${escapeHtml(stat.value)}<`);
    }
    for (const designer of discovery.designers) {
      expect(html).toContain(escapeHtml(designer.name));
      expect(html).toContain(escapeHtml(designer.specialisation));
      expect(html).toContain(escapeHtml(designer.place));
      expect(html).toContain(escapeHtml(designer.tagline));
      expect(html).toContain(`href="${designer.href}"`);
    }
    for (const highlight of discovery.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }

    const recruitment = TALENT_RECRUITMENT;
    expect(html).toContain(escapeHtml(recruitment.description));
    expect(html).toContain(escapeHtml(recruitment.note));
    for (const brand of recruitment.brands) {
      expect(html).toContain(escapeHtml(brand.name));
      expect(html).toContain(escapeHtml(brand.category));
      expect(html).toContain(escapeHtml(brand.place));
      expect(html).toContain(escapeHtml(brand.seekingFor));
      expect(html).toContain(`href="${brand.href}"`);
    }
    for (const highlight of recruitment.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
  });

  it('renders StyleBoxes, projects, attribution, passports and QR labels', () => {
    const styleboxes = COMMERCIAL_STYLEBOXES;
    expect(html).toContain(escapeHtml(styleboxes.description));
    expect(html).toContain(escapeHtml(styleboxes.definition));
    expect(html).toContain(escapeHtml(styleboxes.note));
    for (const item of styleboxes.items) {
      expect(html).toContain(escapeHtml(item.title));
      expect(html).toContain(escapeHtml(item.description));
    }
    for (const step of styleboxes.steps) {
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }

    const projects = CREATIVE_PROJECT_MANAGEMENT;
    expect(html).toContain(escapeHtml(projects.description));
    expect(html).toContain(escapeHtml(projects.note));
    for (const feature of projects.features) {
      expect(html).toContain(escapeHtml(feature.title));
      expect(html).toContain(escapeHtml(feature.description));
    }
    for (const project of projects.projects) {
      expect(html).toContain(escapeHtml(project.title));
      expect(html).toContain(escapeHtml(project.kind));
      expect(html).toContain(escapeHtml(project.year));
      expect(html).toContain(escapeHtml(project.season));
      expect(html).toContain(escapeHtml(project.focus));
      expect(html).toContain(escapeHtml(project.description));
      expect(html).toContain(escapeHtml(project.outcome));
      expect(html).toContain(escapeHtml(project.location));
      expect(html).toContain(escapeHtml(project.brandName));
      expect(html).toContain(escapeHtml(project.designerName));
      expect(html).toContain(`href="${project.href}"`);
      expect(html).toContain(`href="${project.brandHref}"`);
      expect(html).toContain(`href="${project.designerHref}"`);
    }

    const attribution = COLLECTION_ATTRIBUTION;
    expect(html).toContain(escapeHtml(attribution.description));
    expect(html).toContain(escapeHtml(attribution.note));
    for (const feature of attribution.features) {
      expect(html).toContain(escapeHtml(feature.title));
      expect(html).toContain(escapeHtml(feature.description));
    }
    for (const collaboration of attribution.collaborations) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(escapeHtml(collaboration.year));
      expect(html).toContain(escapeHtml(collaboration.brand));
      expect(html).toContain(escapeHtml(collaboration.designer));
      expect(html).toContain(escapeHtml(collaboration.description));
      expect(html).toContain(`href="${collaboration.brandHref}"`);
      expect(html).toContain(`href="${collaboration.designerHref}"`);
    }

    const passport = DIGITAL_DESIGN_PASSPORT_SERVICES;
    expect(html).toContain(escapeHtml(passport.description));
    expect(html).toContain(escapeHtml(passport.note));
    for (const service of passport.services) {
      expect(html).toContain(escapeHtml(service.title));
      expect(html).toContain(escapeHtml(service.description));
    }
    for (const value of [
      passport.passport.id,
      passport.passport.piece,
      passport.passport.pieceType,
      passport.passport.status,
      passport.passport.issued,
      passport.passport.houseName,
      passport.passport.leadDesignerName,
      passport.passport.collectionName,
    ]) {
      expect(html).toContain(escapeHtml(value));
    }
    expect(html).toContain(`href="${passport.passport.verifyHref}"`);
    if (passport.passport.creationHref) {
      expect(html).toContain(`href="${passport.passport.creationHref}"`);
    }

    const qr = QR_LABEL_INTEGRATION;
    expect(html).toContain(escapeHtml(qr.description));
    expect(html).toContain(escapeHtml(qr.note));
    for (const feature of qr.features) {
      expect(html).toContain(escapeHtml(feature.title));
      expect(html).toContain(escapeHtml(feature.description));
    }
    for (const step of qr.steps) {
      expect(html).toContain(escapeHtml(step.number));
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }
    expect(html).toContain(escapeHtml(qr.examplePassportId));
    expect(html).toContain(`href="${qr.exampleVerifyHref}"`);
  });

  it('renders plans, how it works and FAQs', () => {
    const plans = BRAND_PLANS_PRICING;
    expect(html).toContain(escapeHtml(plans.description));
    expect(html).toContain(escapeHtml(plans.note));
    for (const plan of plans.plans) {
      expect(html).toContain(escapeHtml(plan.name));
      expect(html).toContain(escapeHtml(plan.audience));
      expect(html).toContain(escapeHtml(plan.price));
      expect(html).toContain(escapeHtml(plan.description));
      expect(html).toContain(`href="${plan.ctaHref}"`);
      for (const feature of plan.features) {
        expect(html).toContain(escapeHtml(feature));
      }
    }

    const howItWorks = BRAND_HOW_IT_WORKS;
    expect(html).toContain(escapeHtml(howItWorks.description));
    expect(html).toContain(escapeHtml(howItWorks.note));
    for (const step of howItWorks.steps) {
      expect(html).toContain(escapeHtml(step.number));
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }
    for (const item of howItWorks.checklist) {
      expect(html).toContain(escapeHtml(item));
    }

    const faqs = BRAND_FAQS;
    expect(html).toContain(escapeHtml(faqs.description));
    for (const faq of faqs.items) {
      expect(html).toContain(`id="${faq.id}"`);
      expect(html).toContain(escapeHtml(faq.question));
      expect(html).toContain(escapeHtml(faq.answer));
    }
    expect(html).toContain(escapeHtml(faqs.helpLabel));
    expect(html).toContain(`href="${faqs.helpHref}"`);
    expect(html).toContain(escapeHtml(faqs.contactLabel));
    expect(html).toContain(`href="${faqs.contactHref}"`);
  });

  it('renders the join and sign-in closing sections', () => {
    const join = JOIN_AS_BRAND_CTA;
    expect(html).toContain(escapeHtml(join.eyebrow));
    expect(html).toContain(escapeHtml(join.description));
    expect(html).toContain(escapeHtml(join.destination));
    expect(html).toContain(escapeHtml(join.note));
    for (const highlight of join.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    expect(html).toContain(`href="${join.primaryHref}"`);
    expect(html).toContain(`href="${join.secondaryHref}"`);

    const signIn = BRAND_SIGN_IN;
    expect(html).toContain(escapeHtml(signIn.eyebrow));
    expect(html).toContain(escapeHtml(signIn.description));
    expect(html).toContain(escapeHtml(signIn.destination));
    expect(html).toContain(escapeHtml(signIn.note));
    for (const highlight of signIn.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    expect(html).toContain(`href="${signIn.primaryHref}"`);
    expect(html).toContain(`href="${signIn.secondaryHref}"`);
  });

  it('routes /join/brand and keeps neighbouring routes working', () => {
    const routeHtml = renderAtPath('/join/brand');
    expect(routeHtml).toContain('id="brand-hero-heading"');
    expect(routeHtml).toContain('id="brand-sign-in-heading"');
    expect(routeHtml).toContain(escapeHtml(BRAND_LANDING_HERO.title));
    expect(routeHtml).toContain('Registration destination: brand.adorzia.com');

    const joinHtml = renderAtPath('/join');
    expect(joinHtml).not.toContain('id="brand-hero-heading"');

    for (const path of [
      '/brands',
      '/brands/vela-studio',
      '/collaborations',
      '/designers',
      '/styleboxes',
      '/design-passport',
      '/verify',
    ]) {
      const htmlForPath = renderAtPath(path);
      expect(htmlForPath.length, path).toBeGreaterThan(0);
    }
  }, 30000);
});
