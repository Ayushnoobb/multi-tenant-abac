import dotenv from 'dotenv';

dotenv.config();

export class AppConfig {
    public static readonly PORT = process.env.PORT || 3002;
    public static readonly NODE_ENV = process.env.NODE_ENV || 'development';

    // Database
    public static readonly DB_HOST = process.env.DB_HOST || 'localhost';
    public static readonly DB_PORT = parseInt(process.env.DB_PORT || '5432');
    public static readonly DB_USER = process.env.DB_USER || 'postgres';
    public static readonly DB_PASSWORD = process.env.DB_PASSWORD || 'postgres';
    public static readonly DB_NAME = process.env.DB_NAME || 'multi_tenant_db';

    // Redis
    public static readonly REDIS_HOST = process.env.REDIS_HOST || 'localhost';
    public static readonly REDIS_PORT = parseInt(process.env.REDIS_PORT || '6379');

    // Auth
    public static readonly JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';
    public static readonly REFRESH_SECRET = process.env.REFRESH_SECRET || 'super-refresh-secret';
}
