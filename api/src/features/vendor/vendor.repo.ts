import { Sequelize, ModelStatic } from 'sequelize';
import { Vendor, VendorAttributes } from '@multi-tenant/shared';

export class VendorRepository {
    private Model: ModelStatic<Vendor>;

    constructor(sequelize: Sequelize) {
        this.Model = sequelize.models.Vendor as ModelStatic<Vendor>;
    }

    async create(data: Partial<VendorAttributes>): Promise<Vendor> {
        return this.Model.create(data as any);
    }
}
