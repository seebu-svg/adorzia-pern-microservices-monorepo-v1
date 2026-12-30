import { test, expect, type APIRequestContext, type APIResponse } from '@playwright/test';

import {
  ADMIN_CREDENTIALS,
  DESIGNER_CREDENTIALS,
  assertServiceHealthy,
  bearerHeaders,
  fetchDevUserToken,
  resolveE2EConfig,
  waitFor,
} from './support/config';

/**
 * Publish -> Discover -> Verify -> Revoke across Studio, Admin and Discovery.
 *
 * The flow uses only public HTTP surfaces:
 * - Studio owner API (Keycloak dev-designer token) publishes profile, design, publication
 * - Admin API (Keycloak dev-admin token) approves both review gates and the passport case
 * - Discovery public API exposes the projected catalog and live verification
 * - Admin moderation takedown revokes the passport/publication and removes them from Discovery
 */
interface ApiEnvelope<T> {
  data: T;
  meta?: { requestId?: string; timestamp?: string };
}

interface OwnerProfile {
  id: string;
  publicSlug: string;
  displayName: string;
  profileVisibility: string;
  verificationStatus: string;
}

interface OwnerDesign {
  id: string;
  slug: string;
  title: string;
  visibility: string;
  contentVersion: number;
}

interface OwnerPublication {
  id: string;
  slug: string;
  title: string;
  status: string;
  currentRevision: number;
  gates: { gate: string; required: boolean; state: string }[];
}

interface OwnerPassport {
  id: string;
  passportCode: string;
  status: string;
  attestations: { payloadVersion: number; keyId: string; signature: string }[];
}

interface AdminReviewTask {
  id: string;
  publicationId: string;
  revision: number;
  gate: 'editorial' | 'administrative' | 'brand';
  status: string;
}

interface AdminVerificationCase {
  id: string;
  verificationType: string;
  subjectRef: string;
  passportCode: string | null;
  status: string;
}

interface VerifyResult {
  code: string;
  found: boolean;
  passportCode: string;
  status: string;
  verified: boolean;
  revoked: boolean;
  suspended: boolean;
  expired: boolean;
  attestation: { payloadHash: string; signature: string; keyId: string } | null;
  attestationVerification: {
    checked: boolean;
    valid: boolean | null;
    reason: string | null;
  };
  snapshot: Record<string, unknown>;
}

async function readData<T>(response: APIResponse, label: string): Promise<T> {
  const body = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;
  if (!response.ok()) {
    throw new Error(`${label} failed with HTTP ${response.status()}: ${JSON.stringify(body)}`);
  }
  if (!body || body.data === undefined) {
    throw new Error(`${label} response did not include a data envelope: ${JSON.stringify(body)}`);
  }
  return body.data;
}

async function getOptionalData<T>(request: APIRequestContext, url: string, headers: Record<string, string>) {
  const response = await request.get(url, { headers });
  if (!response.ok()) return { status: response.status(), data: null as T | null };
  const body = (await response.json()) as ApiEnvelope<T>;
  return { status: response.status(), data: body.data };
}

test.describe('public content lifecycle', () => {
  test('publish -> discover -> verify -> revoke', async ({ request }) => {
    const config = resolveE2EConfig();
    const studioApi = config.studioApiBase;
    const discoveryApi = config.discoveryApiBase;
    const adminApi = config.adminApiBase;

    await Promise.all([
      assertServiceHealthy(studioApi, 'Studio'),
      assertServiceHealthy(discoveryApi, 'Discovery'),
      assertServiceHealthy(adminApi, 'Admin'),
    ]);

    const studioToken = await fetchDevUserToken(config, DESIGNER_CREDENTIALS);
    const adminToken = await fetchDevUserToken(config, ADMIN_CREDENTIALS);
    const jsonHeaders = { 'Content-Type': 'application/json' };

    const runId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const designSlug = `e2e-design-${runId}`;
    const publicationSlug = `e2e-publication-${runId}`;

    await test.step('Studio: publish profile with a public design and a private draft', async () => {
      const profile = await readData<OwnerProfile>(
        await request.patch(`${studioApi}/profile`, {
          headers: bearerHeaders(studioToken, jsonHeaders),
          data: {
            displayName: 'E2E Designer',
            headline: 'Lifecycle verification studio',
            bio: 'Publishes via Studio and is discovered on Discovery.',
          },
        }),
        'update profile',
      );

      expect(profile.publicSlug).toBeTruthy();
      expect(profile.id).toBeTruthy();

      const publishResult = await readData<{ profile: OwnerProfile; eventId: string }>(
        await request.post(`${studioApi}/profile/publish`, {
          headers: bearerHeaders(studioToken),
        }),
        'publish profile',
      );
      expect(publishResult.profile.profileVisibility).toBe('public');
      expect(publishResult.eventId).toBeTruthy();

      const design = await readData<OwnerDesign>(
        await request.post(`${studioApi}/portfolio/designs`, {
          headers: bearerHeaders(studioToken, jsonHeaders),
          data: {
            slug: designSlug,
            title: `E2E Atelier Piece ${runId}`,
            tagline: 'Lifecycle verification piece',
            description: 'Created by the publish-discover-verify-revoke e2e flow.',
            category: 'outerwear',
            discipline: 'fashion',
            season: 'FW26',
            year: 2026,
            tags: ['e2e', 'lifecycle'],
            materials: ['wool'],
            visibility: 'public',
          },
        }),
        'create public design',
      );
      expect(design.visibility).toBe('public');
      expect(design.slug).toBe(designSlug);

      // Private content must never surface on Discovery.
      const privateDesign = await readData<OwnerDesign>(
        await request.post(`${studioApi}/portfolio/designs`, {
          headers: bearerHeaders(studioToken, jsonHeaders),
          data: {
            slug: `e2e-private-${runId}`,
            title: `E2E Private Draft ${runId}`,
            visibility: 'private',
          },
        }),
        'create private design',
      );
      expect(privateDesign.visibility).toBe('private');
      const privateProbe = await request.get(`${discoveryApi}/designs/${privateDesign.id}`);
      expect(privateProbe.status()).toBe(404);

      const publication = await readData<OwnerPublication>(
        await request.post(`${studioApi}/publications`, {
          headers: bearerHeaders(studioToken, jsonHeaders),
          data: {
            slug: publicationSlug,
            title: `E2E Editorial ${runId}`,
            kind: 'editorial',
            description: 'Publication submitted for the e2e lifecycle.',
            designIds: [design.id],
            tags: ['e2e'],
          },
        }),
        'create publication',
      );
      expect(publication.status).toBe('draft');

      const submitted = await readData<OwnerPublication>(
        await request.post(`${studioApi}/publications/${publication.id}/submit`, {
          headers: bearerHeaders(studioToken),
        }),
        'submit publication',
      );
      expect(submitted.status).toBe('submitted');

      await approvePublicationGates(request, adminApi, adminToken, jsonHeaders, publication.id, runId);
      const published = await waitFor('publication to become published in Studio', async () => {
        const result = await getOptionalData<OwnerPublication>(
          request,
          `${studioApi}/publications/${publication.id}`,
          bearerHeaders(studioToken),
        );
        return result.data && result.data.status === 'published' ? result.data : null;
      });
      expect(published.status).toBe('published');
      expect(published.gates.filter((gate) => gate.required).every((gate) => gate.state === 'approved')).toBe(true);

      const passport = await readData<OwnerPassport>(
        await request.post(`${studioApi}/passports/designs/${design.id}/request`, {
          headers: bearerHeaders(studioToken),
        }),
        'request design passport',
      );
      expect(passport.status).toBe('pending_verification');
      expect(passport.passportCode).toBeTruthy();

      const verificationCase = await waitFor('Admin verification case for the design passport', async () => {
        const result = await getOptionalData<{ items: AdminVerificationCase[] }>(
          request,
          `${adminApi}/verification-cases?status=pending&type=design_passport&pageSize=100`,
          bearerHeaders(adminToken),
        );
        if (!result.data) return null;
        return (
          result.data.items.find(
            (item) =>
              item.verificationType === 'design_passport' &&
              (item.subjectRef === passport.id || item.passportCode === passport.passportCode),
          ) ?? null
        );
      });

      const decision = await readData<{ case: { status: string }; decision: { decision: string }; replay: boolean }>(
        await request.post(`${adminApi}/verification-cases/${verificationCase.id}/decision`, {
          headers: bearerHeaders(adminToken, jsonHeaders),
          data: {
            decision: 'approved',
            note: 'e2e design passport verification',
            decisionRef: `e2e-passport-${runId}`,
          },
        }),
        'approve design passport verification',
      );
      expect(decision.decision.decision).toBe('approved');
      expect(decision.case.status).toBe('approved');

      const verifiedPassport = await waitFor('Studio to apply passport verification', async () => {
        const result = await getOptionalData<OwnerPassport>(
          request,
          `${studioApi}/passports/${passport.id}`,
          bearerHeaders(studioToken),
        );
        return result.data && result.data.status === 'verified' ? result.data : null;
      });
      expect(verifiedPassport.attestations.length).toBeGreaterThan(0);

      await assertDiscoveryCatalog(
        request,
        discoveryApi,
        {
          profile,
          design,
          publicationSlug,
          passportCode: passport.passportCode,
        },
      );

      const verify = await waitFor('Discovery live verification to confirm the passport', async () => {
        const result = await getOptionalData<VerifyResult>(
          request,
          `${discoveryApi}/verify?code=${encodeURIComponent(passport.passportCode)}`,
          {},
        );
        return result.data && result.data.found && result.data.verified ? result.data : null;
      });
      expect(verify.revoked).toBe(false);
      expect(verify.suspended).toBe(false);
      expect(verify.attestation).not.toBeNull();
      expect(verify.attestationVerification.checked).toBe(true);
      expect(verify.attestationVerification.valid).toBe(true);

      await revokeViaModeration(
        request,
        adminApi,
        adminToken,
        jsonHeaders,
        { passportCode: passport.passportCode, publicationId: publication.id },
        runId,
      );

      const revoked = await waitFor('Discovery live verification to report revocation', async () => {
        const result = await getOptionalData<VerifyResult>(
          request,
          `${discoveryApi}/verify?code=${encodeURIComponent(passport.passportCode)}`,
          {},
        );
        return result.data && result.data.revoked ? result.data : null;
      });
      expect(revoked.verified).toBe(false);
      expect(revoked.revoked).toBe(true);

      await waitFor('Discovery catalog to drop the revoked passport', async () => {
        const result = await getOptionalData<Record<string, unknown>>(
          request,
          `${discoveryApi}/passports/${encodeURIComponent(passport.passportCode)}`,
          {},
        );
        return result.status === 404;
      });

      await waitFor('Discovery catalog to drop the taken down publication', async () => {
        const result = await getOptionalData<Record<string, unknown>>(
          request,
          `${discoveryApi}/publications/${publicationSlug}`,
          {},
        );
        return result.status === 404;
      });

      await waitFor('Studio publication to be marked taken down', async () => {
        const result = await getOptionalData<OwnerPublication>(
          request,
          `${studioApi}/publications/${publication.id}`,
          bearerHeaders(studioToken),
        );
        return result.data && result.data.status === 'taken_down' ? result.data : null;
      });

      // The private draft still never surfaced.
      const privateProbeAfter = await request.get(`${discoveryApi}/designs/${privateDesign.id}`);
      expect(privateProbeAfter.status()).toBe(404);
    });
  });
});

async function approvePublicationGates(
  request: APIRequestContext,
  adminApi: string,
  adminToken: string,
  jsonHeaders: Record<string, string>,
  publicationId: string,
  runId: string,
): Promise<void> {
  const tasks = await waitFor('Admin review tasks for the submitted publication', async () => {
    const result = await getOptionalData<{ items: AdminReviewTask[] }>(
      request,
      `${adminApi}/publication-review-tasks?status=pending&pageSize=100`,
      bearerHeaders(adminToken),
    );
    if (!result.data) return null;
    const mine = result.data.items.filter(
      (task) => task.publicationId === publicationId && task.status === 'pending',
    );
    const gates = new Set(mine.map((task) => task.gate));
    return gates.has('editorial') && gates.has('administrative') ? mine : null;
  });

  for (const gate of ['editorial', 'administrative'] as const) {
    const task = tasks.find((candidate) => candidate.gate === gate);
    if (!task) throw new Error(`Missing ${gate} review task for publication ${publicationId}`);
    const decision = await readData<{ decision: { decision: string }; replay: boolean }>(
      await request.post(`${adminApi}/publication-review-tasks/${task.id}/decision`, {
        headers: bearerHeaders(adminToken, jsonHeaders),
        data: {
          decision: 'approve',
          note: `e2e ${gate} approval`,
          decisionRef: `e2e-${gate}-${runId}`,
        },
      }),
      `approve ${gate} gate`,
    );
    expect(decision.decision.decision).toBe('approve');
  }
}

async function assertDiscoveryCatalog(
  request: APIRequestContext,
  discoveryApi: string,
  ids: {
    profile: OwnerProfile;
    design: OwnerDesign;
    publicationSlug: string;
    passportCode: string;
  },
): Promise<void> {
  const designer = await waitFor('Discovery designer catalog entry', async () => {
    const result = await getOptionalData<{ designer: { slug?: string } }>(
      request,
      `${discoveryApi}/designers/${encodeURIComponent(ids.profile.publicSlug)}`,
      {},
    );
    return result.data ?? null;
  });
  expect(designer.designer.slug).toBe(ids.profile.publicSlug);

  const design = await waitFor('Discovery design catalog entry', async () => {
    const result = await getOptionalData<{ id: string; slug: string }>(
      request,
      `${discoveryApi}/designs/${encodeURIComponent(ids.design.id)}`,
      {},
    );
    return result.data ?? null;
  });
  expect(design.id).toBe(ids.design.id);

  const publication = await waitFor('Discovery publication catalog entry', async () => {
    const result = await getOptionalData<{ publication: { slug: string; title: string } }>(
      request,
      `${discoveryApi}/publications/${encodeURIComponent(ids.publicationSlug)}`,
      {},
    );
    return result.data ?? null;
  });
  expect(publication.publication.slug).toBe(ids.publicationSlug);

  const passport = await waitFor('Discovery passport catalog entry', async () => {
    const result = await getOptionalData<{ passportCode: string; status: string }>(
      request,
      `${discoveryApi}/passports/${encodeURIComponent(ids.passportCode)}`,
      {},
    );
    return result.data ?? null;
  });
  expect(passport.passportCode).toBe(ids.passportCode);
  expect(passport.status).toBe('verified');
}

async function revokeViaModeration(
  request: APIRequestContext,
  adminApi: string,
  adminToken: string,
  jsonHeaders: Record<string, string>,
  targets: { passportCode: string; publicationId: string },
  runId: string,
): Promise<void> {
  const passportTakedown = await readData<{ replay: boolean }>(
    await request.post(`${adminApi}/moderation/takedowns`, {
      headers: bearerHeaders(adminToken, jsonHeaders),
      data: {
        entityType: 'passport',
        entityId: targets.passportCode,
        reason: 'e2e lifecycle revoke',
        decisionRef: `e2e-takedown-passport-${runId}`,
      },
    }),
    'order passport takedown',
  );
  expect(passportTakedown.replay).toBe(false);

  const publicationTakedown = await readData<{ replay: boolean }>(
    await request.post(`${adminApi}/moderation/takedowns`, {
      headers: bearerHeaders(adminToken, jsonHeaders),
      data: {
        entityType: 'publication',
        entityId: targets.publicationId,
        reason: 'e2e lifecycle takedown',
        decisionRef: `e2e-takedown-publication-${runId}`,
      },
    }),
    'order publication takedown',
  );
  expect(publicationTakedown.replay).toBe(false);
}
