import { z } from 'zod';
import { commonValidations } from '@multi-tenant/shared';

export const createVendorSchema = z.object({
    name: commonValidations.name,
    status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});
