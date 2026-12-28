import { createLogger } from '@adorzia/logger';

import { env } from '../config/env.js';
import { SERVICE } from '../config/service.js';

export const logger = createLogger({
  service: SERVICE.name,
  level: env.LOG_LEVEL,
});
