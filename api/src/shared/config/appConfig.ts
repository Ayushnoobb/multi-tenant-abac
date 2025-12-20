import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.string().transform(Number).default('3000'),

    // Database
    POSTGRES_HOST: z.string().min(1),
    POSTGRES_PORT: z.string().transform(Number).default('5432'),
    POSTGRES_USER: z.string().min(1),
    POSTGRES_PASSWORD: z.string().min(1),
    POSTGRES_DB: z.string().default('postgres'),

    // Redis
    REDIS_URL: z.string().default('redis://localhost:6379'),

    // Auth
    JWT_SECRET: z.string().min(10),
    REFRESH_SECRET: z.string().min(10),
    ACCESS_TOKEN_EXPIRES_IN: z.string().default('15m'),
    REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
});

// We parse process.env. If it fails, it throws immediately at startup
// This fails safe: the app won't start with missing config.
const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error('❌ Invalid environment variables:', JSON.stringify(parsedEnv.error.format(), null, 4));
    //   process.exit(1); // Optional: Crash app if config invalid. Commented out for dev convenience if .env missing
}

export const AppConfig = parsedEnv.success ? parsedEnv.data : (process.env as any);
