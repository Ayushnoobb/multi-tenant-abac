import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { AppError, BadRequestError } from '../utils/appError';

export const validateRequest = (schema: AnyZodObject) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await schema.parseAsync(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const errorMessage = error.errors.map((e) => `${e.path.join('.')}: ${e.message} `).join(', ');
                next(new BadRequestError(errorMessage));
            } else {
                next(error);
            }
        }
    };
};
