import { Request, Response, NextFunction } from 'express';
import { TenantService } from './tenant.service';
import { TenantRepository } from './tenant.repo';

export const createTenant = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new TenantRepository();
        const service = new TenantService(repo);
        const tenant = await service.createTenant(req.body);
        res.json({ message: 'Tenant provisioned successfully', tenant });
    } catch (e) { next(e); }
};

export const listTenants = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page, limit } = req.query;
        const repo = new TenantRepository();
        const service = new TenantService(repo);
        const response = await service.listTenants(Number(page) || 1, Number(limit) || 10);
        res.json(response);
    } catch (e) { next(e); }
};
