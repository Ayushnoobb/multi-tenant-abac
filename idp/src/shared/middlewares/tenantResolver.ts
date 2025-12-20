import { Request, Response, NextFunction } from 'express';
import { clientManager } from '../database/clientManager';
import { AppError } from '../utils/appError';
import { Tenant } from '../database/models/master';

declare global {
    namespace Express {
        interface Request {
            tenant?: Tenant;
        }
    }
}

export const tenantResolver = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Check for tenant ID in header (Dev/Testing)
        let tenantId = req.headers['x-tenant-id'] as string;

        // TODO: Add Domain/Subdomain Resolution Logic here
        // const host = req.hostname;
        // ... resolve tenantId from host ...

        if (!tenantId) {
            // For now, if no tenant context, just proceed. 
            // Some routes might be public or global (like /health or /login in IDP)
            return next();
        }

        // Initialize/Get Connection (throws if tenant not found or db error)
        await clientManager.getTenantConnection(tenantId);

        // Fetch Tenant Details for Context (Use Master DB)
        const tenant = await Tenant.findByPk(tenantId);
        if (!tenant) {
            throw new AppError('Tenant not found', 404);
        }

        req.tenant = tenant;
        next();
    } catch (error) {
        next(error);
    }
};
