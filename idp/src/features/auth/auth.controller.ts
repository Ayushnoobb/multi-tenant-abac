import { Request, Response, NextFunction } from 'express';
import { User } from '@multi-tenant/shared';
import { tokenService } from '@multi-tenant/shared';
import { AppError } from '@multi-tenant/shared';
import bcrypt from 'bcryptjs';

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new AuthRepository();
        const service = new AuthService(repo);
        const result = await service.login(req.body.email, req.body.password);
        res.json(result);
    } catch (e) { next(e); }
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new AuthRepository();
        const service = new AuthService(repo);
        const result = await service.register(req.body.email, req.body.password);
        res.json({ message: 'User created', userId: result.id });
    } catch (e) { next(e); }
};
