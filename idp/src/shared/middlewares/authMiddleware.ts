import { Request, Response, NextFunction } from 'express';
import { tokenService } from '../auth/tokenService';
import { AppError } from '../utils/appError';

export interface UserContext {
    userId: string;
    tenantId: string;
    tenantType: 'ORG' | 'VENDOR';
    globalRole: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: UserContext;
        }
    }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            throw new AppError('No token provided', 401);
        }

        const token = authHeader.split(' ')[1];
        const decoded = await tokenService.verifyAccessToken(token);

        req.user = decoded as UserContext;
        next();
    } catch (error) {
        next(new AppError('Invalid or expired token', 401));
    }
};
