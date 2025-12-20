import { Request, Response, NextFunction } from 'express';
import { LeadService } from './lead.service';
import { LeadRepository } from './lead.repo';

// Facotry or middleware to inject service?
// Since `req.dbClient` is dynamic, we must instantiate Repo/Service PER REQUEST
// or use a Factory that takes req.

export const createLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new LeadRepository(req.dbClient);
        const service = new LeadService(repo);
        const lead = await service.createLead(req.body);
        res.status(201).json(lead);
    } catch (error) {
        next(error);
    }
};

export const getLeads = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new LeadRepository(req.dbClient);
        const service = new LeadService(repo);
        const leads = await service.getLeads();
        res.json(leads);
    } catch (error) {
        next(error);
    }
};

export const getLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new LeadRepository(req.dbClient);
        const service = new LeadService(repo);
        const lead = await service.getLead(req.params.id);
        res.json(lead);
    } catch (error) {
        next(error);
    }
};

export const updateLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const repo = new LeadRepository(req.dbClient);
        const service = new LeadService(repo);
        const lead = await service.updateLead(req.params.id, req.body);
        res.json(lead);
    } catch (error) {
        next(error);
    }
};
