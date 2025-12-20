import { Router } from 'express';
import authRoutes from './features/auth/auth.routes';
import tenantRoutes from './features/tenant/tenant.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/tenants', tenantRoutes);

export default router;
