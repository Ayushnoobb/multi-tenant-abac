import { z } from 'zod';

export const commonValidations = {
    // Basic Types
    id: z.string().uuid({ message: 'Invalid UUID format' }),
    email: z.string().email({ message: 'Invalid email address' }).toLowerCase(),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    name: z.string().min(1, { message: 'Name is required' }).max(255),
    description: z.string().optional(),

    // Common Fields
    addressString: z.string().min(5, { message: 'Address is too short' }).max(500).optional(),
    phoneNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number format (E.164)' }).optional(),
    url: z.string().url({ message: 'Invalid URL' }).optional(),
    date: z.coerce.date(),
    country: z.string().length(2, { message: 'Invalid country code (ISO 3166-1 alpha-2)' }).optional(),
    zipCode: z.string().min(3).max(10).optional(),

    // Structured Address (Optional usage)
    addressObject: z.object({
        street: z.string().min(1),
        city: z.string().min(1),
        state: z.string().optional(),
        zipCode: z.string().min(1),
        country: z.string().length(2),
    }).optional(),

    // Common Objects
    pagination: z.object({
        page: z.coerce.number().min(1).optional().default(1),
        limit: z.coerce.number().min(1).max(100).optional().default(10),
    }),
};
