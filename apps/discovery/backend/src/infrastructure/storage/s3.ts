import { HeadBucketCommand, S3Client } from '@aws-sdk/client-s3';

import { env } from '../../config/env.js';

let s3Client: S3Client | undefined;

/** S3-compatible client configured for MinIO locally and AWS S3 in production. */
export function getS3Client(): S3Client {
  if (!s3Client) {
    s3Client = new S3Client({
      endpoint: env.S3_ENDPOINT,
      region: env.S3_REGION,
      forcePathStyle: true,
      credentials: {
        accessKeyId: env.S3_ACCESS_KEY,
        secretAccessKey: env.S3_SECRET_KEY,
      },
    });
  }
  return s3Client;
}

/** Readiness probe: verifies the configured bucket is reachable. */
export async function checkStorage(): Promise<void> {
  await getS3Client().send(new HeadBucketCommand({ Bucket: env.S3_BUCKET }));
}

export function resetS3Client(): void {
  s3Client = undefined;
}
