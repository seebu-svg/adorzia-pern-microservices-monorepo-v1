#!/usr/bin/env node
/**
 * Local health report:
 * - Backend liveness checks are required (exit code 1 when any fails).
 * - Frontend, gateway and infrastructure checks are reported as informational
 *   (WARN) so the script also works when only part of the stack is running.
 */
import http from 'node:http';
import net from 'node:net';
import { existsSync, readFileSync } from 'node:fs';

function readRootEnv(key) {
  if (!existsSync('.env')) return undefined;
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (match && match[1] === key) return match[2].replace(/^['"]|['"]$/g, '');
  }
  return undefined;
}

const domains = ['discovery', 'studio', 'brands', 'admin', 'spotlight'];
const backendPorts = { discovery: 4000, studio: 4001, brands: 4002, admin: 4003, spotlight: 4004 };
const frontendPorts = { discovery: 3000, studio: 3001, brands: 3002, admin: 3003, spotlight: 3004 };
const gatewayPort = Number(process.env.ADORZIA_HTTP_PORT || readRootEnv('ADORZIA_HTTP_PORT') || 80);

function httpStatus({ port, path = '/', hostHeader, timeoutMs = 2500 }) {
  return new Promise((resolve, reject) => {
    const request = http.request(
      {
        host: '127.0.0.1',
        port,
        path,
        method: 'GET',
        headers: hostHeader ? { Host: hostHeader } : {},
        timeout: timeoutMs,
      },
      (response) => {
        response.resume();
        resolve(response.statusCode ?? 0);
      },
    );
    request.on('timeout', () => request.destroy(new Error('request timed out')));
    request.on('error', reject);
    request.end();
  });
}

function tcpReachable(port, timeoutMs = 2000) {
  return new Promise((resolve) => {
    const socket = net.connect({ host: '127.0.0.1', port });
    const finish = (ok) => {
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs, () => finish(false));
    socket.once('connect', () => finish(true));
    socket.once('error', () => finish(false));
  });
}

const results = [];
let backendFailed = false;

function record(required, status, label, detail) {
  results.push({ required, status, label, detail });
  console.log(`${status.padEnd(4)} ${label}${detail ? ` (${detail})` : ''}`);
}

for (const domain of domains) {
  const port = backendPorts[domain];
  const label = `backend:${domain} http://localhost:${port}/health`;
  try {
    const status = await httpStatus({ port, path: '/health' });
    if (status === 200) {
      record(true, 'PASS', label);
    } else {
      backendFailed = true;
      record(true, 'FAIL', label, `HTTP ${status}`);
    }
  } catch (error) {
    backendFailed = true;
    record(true, 'FAIL', label, error instanceof Error ? error.message : 'unreachable');
  }
}

for (const domain of domains) {
  const port = frontendPorts[domain];
  const label = `frontend:${domain} http://localhost:${port}/`;
  try {
    const status = await httpStatus({ port, path: '/' });
    record(false, status === 200 ? 'PASS' : 'WARN', label, status === 200 ? '' : `HTTP ${status}`);
  } catch {
    record(false, 'WARN', label, 'not running');
  }
}

const infraChecks = [
  {
    label: 'postgres localhost:5432',
    check: async () => ((await tcpReachable(5432)) ? '' : 'unreachable'),
  },
  {
    label: 'redis localhost:6379',
    check: async () => ((await tcpReachable(6379)) ? '' : 'unreachable'),
  },
  {
    label: 'rabbitmq localhost:5672',
    check: async () => ((await tcpReachable(5672)) ? '' : 'unreachable'),
  },
  {
    label: 'minio http://localhost:9000/minio/health/live',
    check: async () => {
      const status = await httpStatus({ port: 9000, path: '/minio/health/live' });
      return status === 200 ? '' : `HTTP ${status}`;
    },
  },
  {
    label: 'keycloak http://localhost:8080/realms/adorzia',
    check: async () => {
      const status = await httpStatus({
        port: 8080,
        path: '/realms/adorzia/.well-known/openid-configuration',
      });
      return status === 200 ? '' : `HTTP ${status}`;
    },
  },
  {
    label: `gateway http://api.adorzia.localhost${gatewayPort === 80 ? '' : `:${gatewayPort}`}/api/v1/discovery/health`,
    check: async () => {
      const status = await httpStatus({
        port: gatewayPort,
        path: '/api/v1/discovery/health',
        hostHeader: 'api.adorzia.localhost',
      });
      return status === 200 ? '' : `HTTP ${status}`;
    },
  },
];

for (const entry of infraChecks) {
  try {
    const problem = await entry.check();
    record(false, problem ? 'WARN' : 'PASS', entry.label, problem);
  } catch (error) {
    record(false, 'WARN', entry.label, error instanceof Error ? error.message : 'unreachable');
  }
}

const backendFailures = results.filter((item) => item.required && item.status === 'FAIL').length;
const warnings = results.filter((item) => item.status === 'WARN').length;
console.log('');
console.log(
  `Summary: ${backendFailures} backend failure(s), ${warnings} warning(s).${backendFailures > 0 ? ' Start the apps with `pnpm dev`.' : ''}`,
);

if (backendFailed) process.exitCode = 1;
