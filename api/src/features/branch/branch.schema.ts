import { z } from 'zod';
import { commonValidations } from '@multi-tenant/shared';

export const createBranchSchema = z.object({
    name: commonValidations.name,
    address: commonValidations.addressString,
    isHead: z.boolean().optional(),
});
