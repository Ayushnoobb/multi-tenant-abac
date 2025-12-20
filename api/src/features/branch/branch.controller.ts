import { Request, Response, NextFunction } from 'express';
import { BranchService } from './branch.service';
import { BranchRepository } from './branch.repo';

export const createBranch = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new BranchRepository(req.dbClient);
        const service = new BranchService(repo);
        const branch = await service.createBranch(req.body);
        res.status(201).json(branch);
    } catch (err) {
        next(err);
    }
};

export const listBranches = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page, limit } = req.query;
        const repo = new BranchRepository(req.dbClient);
        const service = new BranchService(repo);
        const response = await service.listBranches(
            Number(page) || 1,
            Number(limit) || 10,
            req.query
        );
        res.json(response);
    } catch (err) {
        next(err);
    }
};
