import { Request, Response, NextFunction } from 'express';
import { tokenService, TokenPayload } from '@multi-tenant/shared';

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload;
        }
    }
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const payload = tokenService.verifyAccessToken(token);
        req.user = payload;

        // SECURITY GUARD: Domain <-> Token Binding
        // Ensure the token was issued for THIS tenant
        if (req.tenant && payload.tenantId !== req.tenant.id) {
            // Edge case: System Admin might access any tenant? 
            // If strict multitenancy, NO. They must impersonate or have a specific token.
            // Unless we allow 'SYSTEM' role to bypass.
            if (payload.globalRole !== 'SYSTEM_ADMIN') {
                console.warn(`[Security] Token tenant ${payload.tenantId} mismatch with host resolved tenant ${req.tenant.id}`);
                return res.status(403).json({ error: 'Token mismatch for this tenant' });
            }
        }

        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

export const requireTenantType = (requiredType: 'ORG' | 'VENDOR') => {
    return (req: Request, res: Response, next: NextFunction) => {
        // 1. Check if Resolved Tenant matches context
        // The HOST resolved to a tenant. Is that tenant an ORG or a VENDOR?
        // Wait, the Requirement said: "Organization Portal" and "Vendor Portal".
        // Usually these are just different Routes within the SAME Tenant (The Org).
        // The "TenantType" in our schema refers to top-level. 
        // IF Vendors are sub-entities:
        // Then `req.tenant` is ALWAYS the Organization.
        // The `requiredType` checks if the USER is an Org User or Vendor User.
        // Let's use `req.user.tenantType` (which we put in payload). 

        // Correction: In Plan we said:
        // /org -> requireTenantType('ORG')
        // /vendor -> requireTenantType('VENDOR')

        if (!req.user) {
            return res.status(401).json({ error: 'Unauthenticated' });
        }

        const userType = req.user.tenantType; // 'ORG' | 'VENDOR'

        if (userType !== requiredType) {
            return res.status(403).json({ error: `Access Denied. Requires ${requiredType} context.` });
        }

        next();
    };
};
