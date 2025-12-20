import { Router } from 'express';
import { validateRequest } from '@multi-tenant/shared';
import * as Controller from './branch.controller';
import { createBranchSchema } from './branch.schema';

const router = Router();

router.post('/', validateRequest(createBranchSchema), Controller.createBranch);
router.get('/', Controller.listBranches);

export default router;
