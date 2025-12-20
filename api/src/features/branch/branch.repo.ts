import { Sequelize, ModelStatic } from 'sequelize';
import { Branch, BranchAttributes } from '@multi-tenant/shared';

export class BranchRepository {
    private Model: ModelStatic<Branch>;

    constructor(sequelize: Sequelize) {
        this.Model = sequelize.models.Branch as ModelStatic<Branch>;
    }

    async create(data: Partial<BranchAttributes>): Promise<Branch> {
        return this.Model.create(data as any);
    }

    async findAll(limit: number, offset: number, filters: any = {}): Promise<{ rows: Branch[]; count: number; }> {
        return this.Model.findAndCountAll({
            where: filters,
            limit,
            offset
        });
    }
}
