import { Router } from 'express';
import { validateRequest } from '@multi-tenant/shared';
import * as Controller from './vendor.controller';
import { createVendorSchema } from './vendor.schema';

const router = Router();

router.post('/', validateRequest(createVendorSchema), Controller.createVendor);

export default router;
