import { Router } from 'express';
import { authenticate, requireTenantType } from '../middlewares/auth';
import branchRoutes from '../features/branch/branch.routes';
import vendorRoutes from '../features/vendor/vendor.routes';
import leadRoutes from '../features/lead/lead.routes';
import courseRoutes from '../features/course/course.routes';

const router = Router();

// Organization Context
const orgRouter = Router();
orgRouter.use(requireTenantType('ORG'));
orgRouter.use('/branches', branchRoutes);
orgRouter.use('/vendors', vendorRoutes);
orgRouter.use('/leads', leadRoutes);
// University Example
orgRouter.use('/university', courseRoutes);

// Vendor Context
const vendorRouter = Router();
vendorRouter.use(requireTenantType('VENDOR'));
vendorRouter.get('/dashboard', (req, res) => res.json({ msg: 'Vendor Dashboard' }));

// Mount Contexts
router.use(authenticate);
router.use('/org', orgRouter);
router.use('/vendor', vendorRouter);

export default router;
