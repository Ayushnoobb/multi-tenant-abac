import { mockRedisClient, mockSequelize } from './src/tests/mocks';

// Mock Redis
jest.mock('@multi-tenant/shared/utils/redisClient', () => ({
    redisClient: mockRedisClient
}));

// Mock Sequelize globally if needed (though usually done per test or via repo mocks)
// jest.mock('sequelize', () => {
//   return {
//     Sequelize: jest.fn(() => mockSequelize)
//   }
// });

global.console = {
    ...console,
    // log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};
