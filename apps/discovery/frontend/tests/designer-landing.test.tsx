import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  AWARDS_RECOGNITION,
  DESIGNER_BENEFITS,
  DESIGNER_FAQS,
  DESIGNER_HOW_IT_WORKS,
  DESIGNER_LANDING_HERO,
  DESIGNER_SIGN_IN,
  DIGITAL_DESIGN_PASSPORT,
  FREE_PROFESSIONAL_IDENTITY,
  JOIN_AS_DESIGNER_CTA,
  PAID_COLLABORATION_OPPORTUNITIES,
  PERMANENT_CREATIVE_PROFILE,
  PORTFOLIO_SHOWCASE,
  STYLEATHON_PARTICIPATION,
  STYLEBOX_INTRO,
  VERIFIED_DESIGN_CREDITS,
  designerJoinHref,
  designerSignInHref,
} from '../src/data/designerLanding';
import { DesignerLandingPage } from '../src/pages/DesignerLandingPage';

const html = renderToStaticMarkup(<DesignerLandingPage />);

const SECTION_IDS = [
  'designer-hero-heading',
  'designer-benefits-heading',
  'free-professional-identity-heading',
  'permanent-creative-profile-heading',
  'portfolio-showcase-heading',
  'verified-design-credits-heading',
  'digital-design-passport-heading',
  'stylebox-intro-heading',
  'paid-collaboration-opportunities-heading',
  'styleathon-participation-heading',
  'awards-recognition-heading',
  'how-it-works-heading',
  'designer-faqs-heading',
  'join-as-designer-heading',
  'designer-sign-in-heading',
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

describe('Designer Landing data', () => {
  it('points registration and sign-in to Adorzia Studio', () => {
    expect(designerJoinHref).toMatch(/^https?:\/\//);
    expect(designerJoinHref.endsWith('/join')).toBe(true);
    expect(designerSignInHref).toMatch(/^https?:\/\//);
    expect(designerSignInHref.endsWith('/login')).toBe(true);
  });

  it('assembles hero, benefits and identity datasets', () => {
    expect(DESIGNER_LANDING_HERO.eyebrow).toBe('Join as Designer');
    expect(DESIGNER_LANDING_HERO.primaryHref).toBe(designerJoinHref);
    expect(DESIGNER_LANDING_HERO.secondaryHref).toBe(designerSignInHref);
    expect(DESIGNER_LANDING_HERO.destination).toBe('studio.adorzia.com');
    expect(DESIGNER_LANDING_HERO.note).toContain('studio.adorzia.com');
    expect(DESIGNER_LANDING_HERO.stats).toHaveLength(4);
    expect(
      DESIGNER_LANDING_HERO.stats.every(
        (stat) => stat.label.length > 0 && Number(stat.value) > 0,
      ),
    ).toBe(true);
    expect(DESIGNER_LANDING_HERO.preview.href).toBe(
      `/designers/${DESIGNER_LANDING_HERO.preview.slug}`,
    );
    expect(
      DESIGNER_LANDING_HERO.preview.collectionHref.startsWith('/collections/'),
    ).toBe(true);

    expect(DESIGNER_BENEFITS).toHaveLength(9);
    expect(DESIGNER_BENEFITS.map((benefit) => benefit.number)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
    ]);
    expect(DESIGNER_BENEFITS.map((benefit) => benefit.title)).toEqual([
      'Free Professional Identity',
      'Permanent Creative Profile',
      'Portfolio Showcase',
      'Verified Design Credits',
      'Digital Design Passport',
      'Introduction to StyleBoxes',
      'Paid Collaboration Opportunities',
      'Styleathon Participation',
      'Awards & Recognition',
    ]);
    expect(
      DESIGNER_BENEFITS.every((benefit) => benefit.href.startsWith('#')),
    ).toBe(true);

    expect(FREE_PROFESSIONAL_IDENTITY.highlights).toHaveLength(4);
    expect(FREE_PROFESSIONAL_IDENTITY.benefits).toHaveLength(4);
    expect(FREE_PROFESSIONAL_IDENTITY.primaryHref).toBe(designerJoinHref);
    expect(FREE_PROFESSIONAL_IDENTITY.secondaryHref).toBe('/designers');

    expect(PERMANENT_CREATIVE_PROFILE.features).toHaveLength(4);
    expect(PERMANENT_CREATIVE_PROFILE.profiles).toHaveLength(3);
    expect(
      PERMANENT_CREATIVE_PROFILE.profiles.every(
        (profile) =>
          profile.href === `/designers/${profile.slug}` &&
          profile.tagline.length > 0 &&
          profile.place.length > 0,
      ),
    ).toBe(true);
    expect(PERMANENT_CREATIVE_PROFILE.secondaryHref).toBe(designerJoinHref);
  });

  it('assembles portfolio, credits and passport datasets', () => {
    expect(PORTFOLIO_SHOWCASE.highlights).toHaveLength(4);
    expect(PORTFOLIO_SHOWCASE.pieces).toHaveLength(4);
    expect(
      PORTFOLIO_SHOWCASE.pieces.every(
        (piece) =>
          piece.href.startsWith('/collections/') &&
          piece.passportHref.startsWith('/design-passport/') &&
          piece.collectionHref.startsWith('/collections/') &&
          piece.designerHref === `/designers/${piece.designerSlug}` &&
          piece.materials.length > 0,
      ),
    ).toBe(true);

    expect(VERIFIED_DESIGN_CREDITS.checks).toHaveLength(4);
    expect(VERIFIED_DESIGN_CREDITS.credits).toHaveLength(4);
    expect(
      VERIFIED_DESIGN_CREDITS.credits.every(
        (credit) =>
          credit.passportHref === `/design-passport/${credit.passportId}` &&
          credit.verifyHref.startsWith('/verify?passport=') &&
          credit.designerHref === `/designers/${credit.designerSlug}`,
      ),
    ).toBe(true);

    expect(DIGITAL_DESIGN_PASSPORT.features).toHaveLength(4);
    expect(DIGITAL_DESIGN_PASSPORT.passport.id.length).toBeGreaterThan(0);
    expect(DIGITAL_DESIGN_PASSPORT.passport.checks.length).toBeGreaterThan(0);
    expect(DIGITAL_DESIGN_PASSPORT.passport.history.length).toBeGreaterThan(0);
    expect(
      DIGITAL_DESIGN_PASSPORT.passport.materialNames.length,
    ).toBeGreaterThan(0);
    expect(
      DIGITAL_DESIGN_PASSPORT.passport.verifyHref.startsWith('/verify'),
    ).toBe(true);
  });

  it('assembles StyleBox, opportunities and Styleathon datasets', () => {
    expect(STYLEBOX_INTRO.items).toHaveLength(4);
    expect(STYLEBOX_INTRO.steps).toHaveLength(3);
    expect(STYLEBOX_INTRO.definition.length).toBeGreaterThan(0);
    expect(STYLEBOX_INTRO.primaryHref).toBe('/styleboxes');

    expect(PAID_COLLABORATION_OPPORTUNITIES.types).toHaveLength(5);
    expect(
      PAID_COLLABORATION_OPPORTUNITIES.types.every(
        (summary) =>
          summary.count > 0 &&
          summary.description.length > 0 &&
          summary.href.startsWith('/opportunities'),
      ),
    ).toBe(true);
    expect(PAID_COLLABORATION_OPPORTUNITIES.opportunities).toHaveLength(4);
    expect(
      PAID_COLLABORATION_OPPORTUNITIES.opportunities.every(
        (opportunity) =>
          opportunity.href === `/opportunities/${opportunity.slug}` &&
          opportunity.compensation.length > 0 &&
          opportunity.commitment.length > 0,
      ),
    ).toBe(true);
    expect(PAID_COLLABORATION_OPPORTUNITIES.secondaryHref).toBe(
      designerJoinHref,
    );

    expect(STYLEATHON_PARTICIPATION.challenges).toHaveLength(3);
    expect(STYLEATHON_PARTICIPATION.steps).toHaveLength(3);
    expect(STYLEATHON_PARTICIPATION.highlights).toHaveLength(4);
    expect(
      STYLEATHON_PARTICIPATION.challenges.every(
        (challenge) =>
          challenge.title.length > 0 &&
          challenge.theme.length > 0 &&
          challenge.href.startsWith('/'),
      ),
    ).toBe(true);
  });

  it('assembles awards, how it works, FAQs and closing CTA datasets', () => {
    expect(AWARDS_RECOGNITION.stats).toHaveLength(4);
    expect(AWARDS_RECOGNITION.awards).toHaveLength(4);
    expect(AWARDS_RECOGNITION.categories).toHaveLength(6);
    expect(
      AWARDS_RECOGNITION.categories.every(
        (category) =>
          category.count > 0 &&
          category.href.startsWith('/') &&
          category.ctaLabel.length > 0,
      ),
    ).toBe(true);
    expect(
      AWARDS_RECOGNITION.awards.every(
        (award) =>
          award.href.startsWith('/') &&
          award.recipientHref === `/designers/${award.recipientSlug}`,
      ),
    ).toBe(true);

    expect(DESIGNER_HOW_IT_WORKS.steps).toHaveLength(4);
    expect(DESIGNER_HOW_IT_WORKS.checklist).toHaveLength(4);
    expect(DESIGNER_HOW_IT_WORKS.primaryHref).toBe(designerJoinHref);
    expect(DESIGNER_HOW_IT_WORKS.secondaryHref).toBe(designerSignInHref);

    expect(DESIGNER_FAQS.items).toHaveLength(8);
    expect(new Set(DESIGNER_FAQS.items.map((faq) => faq.id)).size).toBe(
      DESIGNER_FAQS.items.length,
    );
    expect(
      DESIGNER_FAQS.items.every(
        (faq) => faq.question.length > 0 && faq.answer.length > 0,
      ),
    ).toBe(true);

    expect(JOIN_AS_DESIGNER_CTA.title).toBe('Join as Designer');
    expect(JOIN_AS_DESIGNER_CTA.primaryHref).toBe(designerJoinHref);
    expect(JOIN_AS_DESIGNER_CTA.destination).toBe('studio.adorzia.com');
    expect(JOIN_AS_DESIGNER_CTA.note).toContain('studio.adorzia.com');
    expect(JOIN_AS_DESIGNER_CTA.highlights).toHaveLength(4);

    expect(DESIGNER_SIGN_IN.title).toBe('Designer Sign In');
    expect(DESIGNER_SIGN_IN.primaryHref).toBe(designerSignInHref);
    expect(DESIGNER_SIGN_IN.destination).toBe('studio.adorzia.com');
    expect(DESIGNER_SIGN_IN.note).toContain('studio.adorzia.com/login');
    expect(DESIGNER_SIGN_IN.highlights).toHaveLength(4);
  });
});

describe('Designer Landing page', () => {
  it('renders all fifteen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      DESIGNER_LANDING_HERO.title,
      'Designer Benefits',
      'Free Professional Identity',
      'Permanent Creative Profile',
      'Portfolio Showcase',
      'Verified Design Credits',
      'Digital Design Passport',
      'Introduction to StyleBoxes',
      'Paid Collaboration Opportunities',
      'Styleathon Participation',
      'Awards & Recognition',
      'How It Works',
      'FAQs',
      'Join as Designer',
      'Designer Sign In',
    ]) {
      expect(html).toContain(escapeHtml(heading));
    }
  });

  it('renders the hero and designer benefits', () => {
    const hero = DESIGNER_LANDING_HERO;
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

    for (const benefit of DESIGNER_BENEFITS) {
      expect(html).toContain(escapeHtml(benefit.number));
      expect(html).toContain(escapeHtml(benefit.title));
      expect(html).toContain(escapeHtml(benefit.description));
      expect(html).toContain(`href="${benefit.href}"`);
    }
  });

  it('renders the identity, profile and portfolio sections', () => {
    const identity = FREE_PROFESSIONAL_IDENTITY;
    expect(html).toContain(escapeHtml(identity.description));
    expect(html).toContain(escapeHtml(identity.note));
    for (const highlight of identity.highlights) {
      expect(html).toContain(escapeHtml(highlight.label));
      expect(html).toContain(escapeHtml(highlight.value));
    }
    for (const benefit of identity.benefits) {
      expect(html).toContain(escapeHtml(benefit.title));
      expect(html).toContain(escapeHtml(benefit.description));
    }
    expect(html).toContain(`href="${identity.primaryHref}"`);
    expect(html).toContain(`href="${identity.secondaryHref}"`);

    const profile = PERMANENT_CREATIVE_PROFILE;
    expect(html).toContain(escapeHtml(profile.description));
    expect(html).toContain(escapeHtml(profile.note));
    for (const feature of profile.features) {
      expect(html).toContain(escapeHtml(feature.title));
      expect(html).toContain(escapeHtml(feature.description));
    }
    for (const item of profile.profiles) {
      expect(html).toContain(escapeHtml(item.name));
      expect(html).toContain(escapeHtml(item.specialisation));
      expect(html).toContain(escapeHtml(item.place));
      expect(html).toContain(escapeHtml(item.tagline));
      expect(html).toContain(`href="${item.href}"`);
    }

    const portfolio = PORTFOLIO_SHOWCASE;
    expect(html).toContain(escapeHtml(portfolio.description));
    expect(html).toContain(escapeHtml(portfolio.note));
    for (const highlight of portfolio.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    for (const piece of portfolio.pieces) {
      expect(html).toContain(escapeHtml(piece.name));
      expect(html).toContain(escapeHtml(piece.type));
      expect(html).toContain(escapeHtml(piece.description));
      expect(html).toContain(escapeHtml(piece.materials));
      expect(html).toContain(escapeHtml(piece.edition));
      expect(html).toContain(escapeHtml(piece.passportId));
      expect(html).toContain(escapeHtml(piece.designerName));
      expect(html).toContain(escapeHtml(piece.collectionName));
      expect(html).toContain(`href="${piece.href}"`);
    }
  });

  it('renders verified credits and the digital design passport', () => {
    const credits = VERIFIED_DESIGN_CREDITS;
    expect(html).toContain(escapeHtml(credits.description));
    expect(html).toContain(escapeHtml(credits.note));
    for (const check of credits.checks) {
      expect(html).toContain(escapeHtml(check));
    }
    for (const credit of credits.credits) {
      expect(html).toContain(escapeHtml(credit.title));
      expect(html).toContain(escapeHtml(credit.role));
      expect(html).toContain(escapeHtml(credit.brand));
      expect(html).toContain(escapeHtml(credit.year));
      expect(html).toContain(escapeHtml(credit.designerName));
      expect(html).toContain(escapeHtml(credit.passportId));
      expect(html).toContain(`href="${credit.passportHref}"`);
      expect(html).toContain(`href="${credit.verifyHref}"`);
      expect(html).toContain(`href="${credit.designerHref}"`);
    }

    const data = DIGITAL_DESIGN_PASSPORT;
    const passport = data.passport;
    expect(html).toContain(escapeHtml(data.description));
    expect(html).toContain(escapeHtml(data.note));
    for (const feature of data.features) {
      expect(html).toContain(escapeHtml(feature.title));
      expect(html).toContain(escapeHtml(feature.description));
    }
    for (const value of [
      passport.id,
      passport.piece,
      passport.pieceType,
      passport.description,
      passport.edition,
      passport.status,
      passport.issued,
      passport.houseName,
      passport.housePlace,
      passport.leadDesignerName,
      passport.leadDesignerRole,
      passport.collectionName,
      passport.collectionSeason,
      passport.collectionCategory,
      passport.ledger,
      passport.holder,
    ]) {
      expect(html).toContain(escapeHtml(value));
    }
    for (const material of passport.materialNames) {
      expect(html).toContain(escapeHtml(material));
    }
    for (const check of passport.checks) {
      expect(html).toContain(escapeHtml(check));
    }
    for (const event of passport.history) {
      expect(html).toContain(escapeHtml(event.stage));
      expect(html).toContain(escapeHtml(event.date));
      expect(html).toContain(escapeHtml(event.title));
      expect(html).toContain(escapeHtml(event.description));
    }
    expect(html).toContain(`href="${passport.verifyHref}"`);
    expect(html).toContain(`href="${passport.houseHref}"`);
    expect(html).toContain(`href="${passport.leadDesignerHref}"`);
    if (passport.collectionHref) {
      expect(html).toContain(`href="${passport.collectionHref}"`);
    }
    if (passport.creationHref) {
      expect(html).toContain(`href="${passport.creationHref}"`);
    }
  });

  it('renders StyleBoxes, opportunities and Styleathon participation', () => {
    const stylebox = STYLEBOX_INTRO;
    expect(html).toContain(escapeHtml(stylebox.description));
    expect(html).toContain(escapeHtml(stylebox.definition));
    expect(html).toContain(escapeHtml(stylebox.note));
    for (const item of stylebox.items) {
      expect(html).toContain(escapeHtml(item.title));
      expect(html).toContain(escapeHtml(item.description));
    }
    for (const step of stylebox.steps) {
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }
    expect(html).toContain(`href="${stylebox.secondaryHref}"`);

    const opportunities = PAID_COLLABORATION_OPPORTUNITIES;
    expect(html).toContain(escapeHtml(opportunities.description));
    expect(html).toContain(escapeHtml(opportunities.note));
    for (const summary of opportunities.types) {
      expect(html).toContain(escapeHtml(summary.type));
      expect(html).toContain(escapeHtml(summary.description));
      expect(html).toContain(`${summary.count} open`);
      expect(html).toContain(`href="${summary.href}"`);
    }
    for (const opportunity of opportunities.opportunities) {
      expect(html).toContain(escapeHtml(opportunity.title));
      expect(html).toContain(escapeHtml(opportunity.description));
      expect(html).toContain(escapeHtml(opportunity.organisation));
      expect(html).toContain(escapeHtml(opportunity.compensation));
      expect(html).toContain(escapeHtml(opportunity.commitment));
      expect(html).toContain(escapeHtml(opportunity.location));
      expect(html).toContain(escapeHtml(opportunity.workMode));
      expect(html).toContain(escapeHtml(opportunity.closes));
      expect(html).toContain(escapeHtml(opportunity.status));
      expect(html).toContain(`href="${opportunity.href}"`);
      expect(html).toContain(`href="${opportunity.organisationHref}"`);
    }

    const styleathon = STYLEATHON_PARTICIPATION;
    expect(html).toContain(escapeHtml(styleathon.description));
    expect(html).toContain(escapeHtml(styleathon.note));
    for (const challenge of styleathon.challenges) {
      expect(html).toContain(escapeHtml(challenge.title));
      expect(html).toContain(escapeHtml(challenge.theme));
      expect(html).toContain(escapeHtml(challenge.summary));
      expect(html).toContain(escapeHtml(challenge.status));
      expect(html).toContain(escapeHtml(challenge.deadline));
      expect(html).toContain(escapeHtml(challenge.prize));
      expect(html).toContain(escapeHtml(challenge.entries));
      expect(html).toContain(`href="${challenge.href}"`);
    }
    for (const step of styleathon.steps) {
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }
    for (const highlight of styleathon.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    expect(html).toContain(`href="${styleathon.primaryHref}"`);
    expect(html).toContain(`href="${styleathon.secondaryHref}"`);
  });

  it('renders awards, how it works and FAQs', () => {
    const awards = AWARDS_RECOGNITION;
    expect(html).toContain(escapeHtml(awards.description));
    expect(html).toContain(escapeHtml(awards.note));
    for (const stat of awards.stats) {
      expect(html).toContain(escapeHtml(stat.label));
      expect(html).toContain(`>${escapeHtml(stat.value)}<`);
    }
    for (const award of awards.awards) {
      expect(html).toContain(escapeHtml(award.name));
      expect(html).toContain(escapeHtml(award.organisation));
      expect(html).toContain(escapeHtml(award.category));
      expect(html).toContain(escapeHtml(award.year));
      expect(html).toContain(escapeHtml(award.recipient));
      expect(html).toContain(escapeHtml(award.citation));
      expect(html).toContain(escapeHtml(award.description));
      expect(html).toContain(escapeHtml(award.scope));
      expect(html).toContain(`href="${award.href}"`);
      expect(html).toContain(`href="${award.recipientHref}"`);
    }
    for (const category of awards.categories) {
      expect(html).toContain(escapeHtml(category.name));
      expect(html).toContain(escapeHtml(category.description));
      expect(html).toContain(escapeHtml(category.ctaLabel));
      expect(html).toContain(`${category.count} honourees`);
      expect(html).toContain(`href="${category.href}"`);
    }

    const howItWorks = DESIGNER_HOW_IT_WORKS;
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

    const faqs = DESIGNER_FAQS;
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
    const join = JOIN_AS_DESIGNER_CTA;
    expect(html).toContain(escapeHtml(join.eyebrow));
    expect(html).toContain(escapeHtml(join.description));
    expect(html).toContain(escapeHtml(join.destination));
    expect(html).toContain(escapeHtml(join.note));
    for (const highlight of join.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    expect(html).toContain(`href="${join.primaryHref}"`);
    expect(html).toContain(`href="${join.secondaryHref}"`);

    const signIn = DESIGNER_SIGN_IN;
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

  it('routes /join/designer and keeps neighbouring routes working', () => {
    const routeHtml = renderAtPath('/join/designer');
    expect(routeHtml).toContain('id="designer-hero-heading"');
    expect(routeHtml).toContain('id="designer-sign-in-heading"');
    expect(routeHtml).toContain(escapeHtml(DESIGNER_LANDING_HERO.title));
    expect(routeHtml).toContain('Registration destination: studio.adorzia.com');

    const joinHtml = renderAtPath('/join');
    expect(joinHtml).not.toContain('id="designer-hero-heading"');

    for (const path of [
      '/designers',
      '/designers/amara-okafor',
      '/opportunities',
      '/styleboxes',
      '/verify',
      '/spotlight/awards',
      '/spotlight/styleathon',
    ]) {
      const htmlForPath = renderAtPath(path);
      expect(htmlForPath.length, path).toBeGreaterThan(0);
    }
  }, 30000);
});
