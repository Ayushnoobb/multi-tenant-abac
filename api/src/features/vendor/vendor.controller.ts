import { Request, Response, NextFunction } from 'express';
import { VendorService } from './vendor.service';
import { VendorRepository } from './vendor.repo';

export const createVendor = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new VendorRepository(req.dbClient);
        const service = new VendorService(repo);
        const vendor = await service.createVendor(req.body);
        res.status(201).json(vendor);
    } catch (err) {
        next(err);
    }
};
