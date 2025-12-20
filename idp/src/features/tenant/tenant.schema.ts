import { z } from 'zod';
import { commonValidations } from '@multi-tenant/shared';

export const createTenantSchema = z.object({
    name: commonValidations.name,
    domain: z.string().min(1),
    type: z.enum(['ORG', 'VENDOR']),
    ownerUserId: commonValidations.id
});
