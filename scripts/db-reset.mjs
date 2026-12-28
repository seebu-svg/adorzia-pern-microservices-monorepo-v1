#!/usr/bin/env node
/**
 * Destructive developer utility: drops and recreates the five service-owned
 * local databases (never the Keycloak `identity_db`). Requires explicit
 * confirmation by typing RESET in a terminal; `--yes` skips the prompt only
 * for intentional automation.
 */
import { execFileSync } from 'node:child_process';
import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline/promises';

const CONFIRMATION = 'RESET';
const adminUser = process.env.POSTGRES_ADMIN_USER ?? 'adorzia';

const databases = [
  { service: 'discovery', name: 'discovery_db', owner: 'discovery_user' },
  { service: 'studio', name: 'studio_db', owner: 'studio_user' },
  { service: 'brands', name: 'brands_db', owner: 'brands_user' },
  { service: 'admin', name: 'admin_db', owner: 'admin_user' },
  { service: 'spotlight', name: 'spotlight_db', owner: 'spotlight_user' },
];

async function confirmReset() {
  if (process.argv.includes('--yes')) {
    console.log('--yes supplied: skipping interactive confirmation.');
    return true;
  }
  if (!stdin.isTTY) {
    console.error(
      'Refusing to reset databases without an interactive terminal. Re-run with --yes for intentional automation.',
    );
    return false;
  }

  const rl = createInterface({ input: stdin, output: stdout });
  try {
    const answer = await rl.question(
      `This will DROP and RECREATE: ${databases.map((db) => db.name).join(', ')}\nType ${CONFIRMATION} to continue: `,
    );
    return answer.trim() === CONFIRMATION;
  } finally {
    rl.close();
  }
}

function runSql(sql) {
  execFileSync(
    'docker',
    [
      'compose',
      'exec',
      '-T',
      'postgres',
      'psql',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      adminUser,
      '-d',
      'postgres',
      '-c',
      sql,
    ],
    { stdio: 'inherit' },
  );
}

const confirmed = await confirmReset();
if (!confirmed) {
  console.error('Database reset cancelled. Nothing was changed.');
  process.exit(1);
}

try {
  for (const db of databases) {
    console.log(`Resetting ${db.name} ...`);
    runSql(`SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${db.name}' AND pid <> pg_backend_pid();`);
    runSql(`DROP DATABASE IF EXISTS "${db.name}";`);
    runSql(`CREATE DATABASE "${db.name}" OWNER "${db.owner}";`);
    runSql(`REVOKE CONNECT ON DATABASE "${db.name}" FROM PUBLIC;`);
    runSql(`GRANT CONNECT ON DATABASE "${db.name}" TO "${db.owner}";`);
  }
  console.log('');
  console.log('Databases reset. Run `pnpm db:migrate` and `pnpm db:seed` to rebuild schema and seed data.');
} catch (error) {
  console.error('Database reset failed. Is the infrastructure running (`pnpm infra:up`)?');
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
