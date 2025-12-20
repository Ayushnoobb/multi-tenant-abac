import { Tenant } from '@multi-tenant/shared';

export class TenantRepository {
    async create(data: any) {
        return Tenant.create(data);
    }

    async findAll(limit: number, offset: number) {
        return Tenant.findAndCountAll({ limit, offset });
    }
}
