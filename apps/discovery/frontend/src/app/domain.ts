import type { ServiceName } from '@adorzia/types';

export interface DomainMeta {
  service: ServiceName;
  /** Short display name, e.g. "Discovery". */
  name: string;
  /** Full product title, e.g. "Adorzia Discovery". */
  title: string;
  tagline: string;
  description: string;
  /** Production hostname owned by this domain application. */
  domain: string;
  apiPort: number;
  frontendPort: number;
}

export const DOMAIN: DomainMeta = {
  service: 'discovery',
  name: 'Discovery',
  title: 'Adorzia Discovery',
  tagline: 'Where exceptional design is discovered.',
  description:
    'Public discovery and recognition experience for adorzia.com — explore creators, collections and spotlighted work.',
  domain: 'adorzia.com',
  apiPort: 4000,
  frontendPort: 3000,
};
