#!/usr/bin/env node
/**
 * Non-destructive local setup: copies each `.env.example` to `.env` only when
 * the target file does not already exist. Existing `.env` files are never modified.
 */
import { constants, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.cwd();
const domains = ['discovery', 'studio', 'brands', 'admin', 'spotlight'];

const targets = [
  { label: 'root', dir: repoRoot },
  ...domains.flatMap((domain) => [
    { label: `${domain} backend`, dir: join(repoRoot, 'apps', domain, 'backend') },
    { label: `${domain} frontend`, dir: join(repoRoot, 'apps', domain, 'frontend') },
  ]),
];

let created = 0;
let skipped = 0;
let missingExample = 0;

for (const target of targets) {
  const examplePath = join(target.dir, '.env.example');
  const envPath = join(target.dir, '.env');

  if (!existsSync(examplePath)) {
    console.log(`SKIP   ${target.label}: no .env.example found`);
    missingExample += 1;
    continue;
  }

  if (existsSync(envPath)) {
    console.log(`KEEP   ${target.label}: .env already exists (left untouched)`);
    skipped += 1;
    continue;
  }

  copyFileSync(examplePath, envPath, constants.COPYFILE_EXCL);
  console.log(`CREATE ${target.label}: .env copied from .env.example`);
  created += 1;
}

console.log('');
console.log(
  `Setup complete: ${created} created, ${skipped} kept, ${missingExample} skipped (no example).`,
);
console.log('Next steps:');
console.log('  1. pnpm infra:up');
console.log('  2. pnpm db:generate && pnpm db:migrate');
console.log('  3. pnpm dev');
