import { z } from 'zod';

const optionalText = (max: number) => z.string().trim().max(max).nullable().optional();
const stringList = z.array(z.string().trim().min(1).max(120)).max(100);

export const updateProfileSchema = z
  .object({
    displayName: z.string().trim().min(1).max(120).optional(),
    headline: optionalText(180),
    bio: z.unknown().optional(),
    quote: optionalText(320),
    studioName: optionalText(120),
    city: optionalText(120),
    country: optionalText(120),
    specialisations: stringList.optional(),
    skills: z.unknown().optional(),
    education: z.unknown().optional(),
    experience: z.unknown().optional(),
    socialLinks: z.record(z.string().trim().min(1).max(60), z.string().trim().max(500)).optional(),
    avatarAssetId: z.uuid().nullable().optional(),
    coverAssetId: z.uuid().nullable().optional(),
    availability: optionalText(80),
    publicRankOptIn: z.boolean().optional(),
  })
  .strict();

export const createMediaUploadSchema = z.object({
  fileName: z.string().trim().min(1).max(200),
  mime: z.enum(['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  bytes: z.number().int().min(1).max(20 * 1024 * 1024),
  checksum: z.string().trim().min(8).max(128).optional(),
  altText: z.string().trim().max(300).optional(),
});

export const completeMediaUploadSchema = z.object({
  releasePublic: z.boolean().default(false),
});

export const verificationRequestSchema = z.object({
  note: z.string().trim().max(1000).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type CreateMediaUploadInput = z.infer<typeof createMediaUploadSchema>;
