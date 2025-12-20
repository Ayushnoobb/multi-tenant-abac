import { Router } from 'express';
import { validateRequest } from '@multi-tenant/shared';
import { createTenantSchema } from './tenant.schema';
import * as Controller from './tenant.controller';

const router = Router();

router.post('/', validateRequest(createTenantSchema), Controller.createTenant);
router.get('/', Controller.listTenants);

export default router;
