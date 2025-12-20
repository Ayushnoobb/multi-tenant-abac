import { createClient, RedisClientType } from 'redis';

class RedisClient {
    public client: RedisClientType;

    constructor() {
        const url = process.env.REDIS_URL || 'redis://localhost:6379';
        this.client = createClient({ url });

        this.client.on('error', (err) => console.error('[Redis Client Error]', err));
        this.client.on('connect', () => console.log('[Redis] Connected'));
    }

    public async connect(): Promise<void> {
        if (!this.client.isOpen) {
            await this.client.connect();
        }
    }

    public async get(key: string): Promise<string | null> {
        return this.client.get(key);
    }

    public async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
        if (ttlSeconds) {
            await this.client.set(key, value, { EX: ttlSeconds });
        } else {
            await this.client.set(key, value);
        }
    }

    public async del(key: string): Promise<void> {
        await this.client.del(key);
    }
}

export const redisClient = new RedisClient();
