import { TenantRepository } from './tenant.repo';
import { clientManager, initTenantModels, getPagination, getPagingData } from '@multi-tenant/shared';
import { Sequelize } from 'sequelize';
import { AppError } from '@multi-tenant/shared';

export class TenantService {
    constructor(private repo: TenantRepository) { }

    async listTenants(page: number, limit: number) {
        const { limit: l, offset } = getPagination(page, limit);
        const data = await this.repo.findAll(l, offset);
        return getPagingData(data, page, l);
    }

    async createTenant(data: { name: string, domain: string, type: string, ownerUserId: string }) {
        const { name, domain, type, ownerUserId } = data;

        const dbName = `tenant_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now()} `;

        const tenant = await this.repo.create({
            name,
            domains: [domain],
            type,
            status: 'ACTIVE',
            dbName,
            ownerUserId
        });

        await this.provisionDatabase(dbName);

        return tenant;
    }

    private async provisionDatabase(dbName: string) {
        // Use the imported singleton clientManager directly
        const masterInfo = clientManager.getMasterConnection();

        await masterInfo.query(`CREATE DATABASE "${dbName}"; `);

        const dbConfig = (masterInfo as any).connectionManager.config;
        const tenantClient = new Sequelize(dbName, dbConfig.username, dbConfig.password, {
            host: dbConfig.host,
            port: dbConfig.port,
            dialect: 'postgres',
            logging: false
        });

        try {
            initTenantModels(tenantClient);
            await tenantClient.sync();
        } finally {
            await tenantClient.close();
        }
    }
}
