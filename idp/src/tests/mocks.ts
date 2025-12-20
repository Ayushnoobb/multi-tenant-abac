import { Sequelize } from 'sequelize';

export const mockSequelize = {
    authenticate: jest.fn().mockResolvedValue(true),
    sync: jest.fn().mockResolvedValue(true),
    close: jest.fn().mockResolvedValue(true),
    define: jest.fn().mockReturnValue({
        belongsTo: jest.fn(),
        hasMany: jest.fn(),
        belongsToMany: jest.fn(),
    }),
    query: jest.fn(),
    transaction: jest.fn().mockImplementation((callback) => callback()),
} as unknown as Sequelize;

export const mockRedisClient = {
    connect: jest.fn().mockResolvedValue(true),
    get: jest.fn(),
    set: jest.fn(),
    del: jest.fn(),
    disconnect: jest.fn(),
    on: jest.fn(),
};
