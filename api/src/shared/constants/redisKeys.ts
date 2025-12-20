export const RedisKeys = {
    // Tenant Resolution
    TENANT_DOMAIN: (domain: string) => `tenant:domain:${domain}`,

    // Sessions / Auth
    REFRESH_TOKEN: (userId: string, familyId: string) => `auth:refresh:${userId}:${familyId}`,
    USER_SESSION: (userId: string) => `auth:session:${userId}`,
    BLACKLIST_TOKEN: (jti: string) => `auth:blacklist:${jti}`,

    // Rate Limiting
    RATE_LIMIT: (ip: string, endpoint: string) => `ratelimit:${ip}:${endpoint}`,

    // Cache
    ORG_PERMISSION_CACHE: (roleId: string) => `cache:perm:role:${roleId}`,

    // Config
    TENANT_CONFIG: (tenantId: string) => `config:tenant:${tenantId}`,
};

export const RedisTTL = {
    TENANT_DOMAIN: 3600, // 1 hour
    REFRESH_TOKEN: 7 * 24 * 3600, // 7 days
    USER_SESSION: 24 * 3600, // 1 day
    BLACKLIST_TOKEN: 15 * 60, // 15 mins (access token life)
    RATE_LIMIT: 60, // 1 minute window
    ORG_PERMISSION_CACHE: 300, // 5 mins
};
