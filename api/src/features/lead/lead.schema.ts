import { z } from 'zod';
import { commonValidations } from '@multi-tenant/shared';

export const createLeadSchema = z.object({
    firstName: commonValidations.name,
    lastName: commonValidations.name,
    email: commonValidations.email,
    source: z.string().optional(),
    status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'LOST', 'WON']).optional(),
    assignedToUserId: commonValidations.id.optional(),
});

export const updateLeadSchema = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().email().optional(), // Keeping independent for optional updates vs required creation
    source: z.string().optional(),
    status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'LOST', 'WON']).optional(),
    assignedToUserId: z.string().uuid().optional(),
});

export const leadIdParamSchema = z.object({
    id: commonValidations.id,
});
