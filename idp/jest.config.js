module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ['**/*.test.ts', '**/*.spec.ts'],
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    verbose: true,
    moduleNameMapper: {
        '@multi-tenant/shared/(.*)': '<rootDir>/src/shared/$1',
        '@multi-tenant/shared': '<rootDir>/src/shared'
    }
};
