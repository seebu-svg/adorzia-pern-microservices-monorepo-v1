import { Router } from 'express';

import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';

/**
 * Auth probe module. Future identity-adjacent routes (session bootstrap, preferences)
 * live under `modules/auth`. The actual authentication provider is Keycloak.
 */
export const authRouter = Router();

/** Protected test endpoint returning the caller resolved from a valid Keycloak token. */
authRouter.get('/me', authenticate, (req, res) => {
  ok(res, req.user);
});
