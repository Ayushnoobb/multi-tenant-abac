import { Sequelize } from 'sequelize';
import { LRUCache } from 'lru-cache';
import { initMasterModels } from './models/master';
import { initTenantModels } from './models/tenant';
import { Tenant } from './models/master';

interface DbConfig {
    host: string;
    port: number;
    user: string;
    pass: string;
}

class ClientManager {
    private masterClient: Sequelize;
    private tenantCache: LRUCache<string, Sequelize>;
    private dbConfig: DbConfig;

    constructor() {
        // Determine DB Config from Env (Simplification for now)
        this.dbConfig = {
            host: process.env.POSTGRES_HOST || 'localhost',
            port: Number(process.env.POSTGRES_PORT) || 5432,
            user: process.env.POSTGRES_USER || 'admin',
            pass: process.env.POSTGRES_PASSWORD || 'password',
        };

        // 1. Initialize Master Connection
        this.masterClient = new Sequelize('master_db', this.dbConfig.user, this.dbConfig.pass, {
            host: this.dbConfig.host,
            port: this.dbConfig.port,
            dialect: 'postgres',
            logging: false,
            pool: {
                max: 5,
                min: 0,
                acquire: 30000,
                idle: 10000
            }
        });

        initMasterModels(this.masterClient);

        // 2. Initialize LRU for Tenants
        this.tenantCache = new LRUCache<string, Sequelize>({
            max: 50, // Max 50 active tenant connections
            ttl: 1000 * 60 * 30, // 30 Minutes TTL
            dispose: (value, key) => {
                console.log(`[ClientManager] Evicting connection for tenant ${key}`);
                value.close().catch(console.error);
            }
        });
    }

    public getMasterConnection(): Sequelize {
        return this.masterClient;
    }

    /**
     * Retrieves or creates a connection for a specific tenant.
     * Uses LRU caching to manage connection lifecycle.
     */
    public async getTenantConnection(tenantId: string): Promise<Sequelize> {
        // 1. Check Cache
        if (this.tenantCache.has(tenantId)) {
            return this.tenantCache.get(tenantId)!;
        }

        // 2. Resolve Tenant DB Name from Master
        const tenant = await Tenant.findByPk(tenantId);
        if (!tenant) {
            throw new Error(`Tenant ${tenantId} not found`);
        }

        // 3. Create New Connection
        // NOTE: In production, we might fetch password from Vault/AWS Secrets using tenant ID
        // For now, assuming same Postgres credentials, different DB name
        const tenantClient = new Sequelize(tenant.dbName, this.dbConfig.user, this.dbConfig.pass, {
            host: this.dbConfig.host,
            port: this.dbConfig.port,
            dialect: 'postgres',
            logging: false,
            pool: {
                max: 10, // Max connections per tenant instance
                min: 0,
                acquire: 30000,
                idle: 10000 // Close idle connections faster
            }
        });

        try {
            await tenantClient.authenticate();
            // Initialize Models for this connection
            initTenantModels(tenantClient);

            // 4. Cache it
            this.tenantCache.set(tenantId, tenantClient);
            console.log(`[ClientManager] Established connection for tenant ${tenantId} (${tenant.domains[0]})`);

            return tenantClient;
        } catch (err) {
            console.error(`[ClientManager] Failed to connect to tenant db ${tenant.dbName}:`, err);
            throw err;
        }
    }
}

export const clientManager = new ClientManager();
