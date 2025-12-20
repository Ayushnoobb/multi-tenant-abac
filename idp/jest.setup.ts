import { mockRedisClient } from './src/tests/mocks';

// Mock Redis
jest.mock('@multi-tenant/shared/utils/redisClient', () => ({
    redisClient: mockRedisClient
}));

global.console = {
    ...console,
    // log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};
