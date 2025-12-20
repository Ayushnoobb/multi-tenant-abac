import { z } from 'zod';
import { commonValidations } from '@multi-tenant/shared';

export const loginSchema = z.object({
    email: commonValidations.email,
    password: z.string().min(1),
});

export const registerSchema = z.object({
    email: commonValidations.email,
    password: commonValidations.password,
});
