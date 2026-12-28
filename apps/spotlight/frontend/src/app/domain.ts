import type { ServiceName } from '@adorzia/types';
import { hostFromPublicUrl } from '@adorzia/types';

import { appUrls } from '../utils/env';

export interface DomainMeta {
  service: ServiceName;
  /** Short display name, e.g. "Spotlight". */
  name: string;
  /** Full product title, e.g. "Adorzia Spotlight". */
  title: string;
  tagline: string;
  description: string;
  /** Production hostname owned by this domain application. */
  domain: string;
  apiPort: number;
  frontendPort: number;
}

export const DOMAIN: DomainMeta = {
  service: 'spotlight',
  name: 'Spotlight',
  title: 'Adorzia Spotlight',
  tagline: 'Celebrating the work that stands out.',
  description:
    'Featured showcases, awards and editorial spotlight for standout design work.',
  domain: hostFromPublicUrl(appUrls.spotlight),
  apiPort: 4004,
  frontendPort: 3004,
};
