import { Router } from 'express';
import { loginSchema, registerSchema } from './auth.schema';
import * as Controller from './auth.controller';
import { validateRequest } from '@multi-tenant/shared';

const router = Router();

router.post('/login', validateRequest(loginSchema), Controller.login);
router.post('/register', validateRequest(registerSchema), Controller.register);

export default router;
