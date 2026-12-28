import type { ServiceName } from '@adorzia/types';

export interface DomainMeta {
  service: ServiceName;
  /** Short display name, e.g. "Admin". */
  name: string;
  /** Full product title, e.g. "Adorzia Admin". */
  title: string;
  tagline: string;
  description: string;
  /** Production hostname owned by this domain application. */
  domain: string;
  apiPort: number;
  frontendPort: number;
}

export const DOMAIN: DomainMeta = {
  service: 'admin',
  name: 'Admin',
  title: 'Adorzia Admin',
  tagline: 'Operate and govern the Adorzia platform.',
  description:
    'Internal platform administration, moderation and governance console.',
  domain: 'admin.adorzia.com',
  apiPort: 4003,
  frontendPort: 3003,
};
