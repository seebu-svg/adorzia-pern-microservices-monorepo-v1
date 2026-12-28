import type { ServiceName } from '@adorzia/types';
import { hostFromPublicUrl } from '@adorzia/types';

import { appUrls } from '../utils/env';

export interface DomainMeta {
  service: ServiceName;
  /** Short display name, e.g. "Brands". */
  name: string;
  /** Full product title, e.g. "Adorzia Brands". */
  title: string;
  tagline: string;
  description: string;
  /** Production hostname owned by this domain application. */
  domain: string;
  apiPort: number;
  frontendPort: number;
}

export const DOMAIN: DomainMeta = {
  service: 'brands',
  name: 'Brands',
  title: 'Adorzia Brands',
  tagline: 'Where brands meet standout design.',
  description:
    'Brand profiles, collaboration and campaign management for brands working with Adorzia designers.',
  domain: hostFromPublicUrl(appUrls.brands),
  apiPort: 4002,
  frontendPort: 3002,
};
