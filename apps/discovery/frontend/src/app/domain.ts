import type { ServiceName } from '@adorzia/types';
import { hostFromPublicUrl } from '@adorzia/types';

import { appUrls } from '../utils/env';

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
    'Public discovery and recognition experience — explore creators, collections and spotlighted work.',
  domain: hostFromPublicUrl(appUrls.discovery),
  apiPort: 4000,
  frontendPort: 3000,
};
