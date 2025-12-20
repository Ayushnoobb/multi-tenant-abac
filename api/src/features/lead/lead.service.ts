import { LeadRepository } from './lead.repo';
import { LeadAttributes, NotFoundError } from '@multi-tenant/shared';

export class LeadService {
    private repo: LeadRepository;

    constructor(repo: LeadRepository) {
        this.repo = repo;
    }

    async createLead(data: Partial<LeadAttributes>) {
        // Add business logic here (e.g., check dupes, notify sales)
        return this.repo.create(data);
    }

    async getLeads() {
        return this.repo.findAll();
    }

    async getLead(id: string) {
        const lead = await this.repo.findById(id);
        if (!lead) throw new NotFoundError(`Lead with id ${id} not found`);
        return lead;
    }

    async updateLead(id: string, data: Partial<LeadAttributes>) {
        const updated = await this.repo.update(id, data);
        if (!updated) throw new NotFoundError(`Lead with id ${id} not found`);
        return updated;
    }
}
