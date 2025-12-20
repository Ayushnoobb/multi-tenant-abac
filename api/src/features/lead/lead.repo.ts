import { Sequelize, ModelStatic } from 'sequelize';
import { Lead, LeadAttributes } from '@multi-tenant/shared';

// Repository deals with DB access. 
// It needs the dynamic Sequelize Model for the current Request Context.
// We can pass the `dbClient` (Sequelize Instance) to the constructor or method.

export class LeadRepository {
    private LeadModel: ModelStatic<Lead>;

    constructor(sequelize: Sequelize) {
        // We assume the model is initialized. 
        this.LeadModel = sequelize.models.Lead as ModelStatic<Lead>;
        if (!this.LeadModel) {
            throw new Error('Lead Model not initialized on this client');
        }
    }

    async create(data: Partial<LeadAttributes>): Promise<Lead> {
        return this.LeadModel.create(data as any);
    }

    async findById(id: string): Promise<Lead | null> {
        return this.LeadModel.findByPk(id);
    }

    async findAll(query?: any): Promise<Lead[]> {
        return this.LeadModel.findAll({ where: query });
    }

    async update(id: string, data: Partial<LeadAttributes>): Promise<Lead | null> {
        const lead = await this.LeadModel.findByPk(id);
        if (!lead) return null;
        return lead.update(data);
    }

    async delete(id: string): Promise<boolean> {
        const deleted = await this.LeadModel.destroy({ where: { id: id as any } });
        return deleted > 0;
    }
}
