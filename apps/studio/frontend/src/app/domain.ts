import type { ServiceName } from '@adorzia/types';
import { hostFromPublicUrl } from '@adorzia/types';

import { appUrls } from '../utils/env';

export interface DomainMeta {
  service: ServiceName;
  /** Short display name, e.g. "Studio". */
  name: string;
  /** Full product title, e.g. "Adorzia Studio". */
  title: string;
  tagline: string;
  description: string;
  /** Production hostname owned by this domain application. */
  domain: string;
  apiPort: number;
  frontendPort: number;
}

export const DOMAIN: DomainMeta = {
  service: 'studio',
  name: 'Studio',
  title: 'Adorzia Studio',
  tagline: 'The creative workspace for designers and brands.',
  description:
    'Creative studio workspace where designers and brands collaborate on projects, assets and reviews.',
  domain: hostFromPublicUrl(appUrls.studio),
  apiPort: 4001,
  frontendPort: 3001,
};
