import { AuthService } from './auth.service';
import { AuthRepository } from './auth.repo';
import { UnauthorizedError } from '@multi-tenant/shared';
import bcrypt from 'bcryptjs';

// Mock Repository
const mockRepo = {
    findByEmail: jest.fn(),
    create: jest.fn(),
} as unknown as AuthRepository;

// Mock Dependencies
jest.mock('bcryptjs');
jest.mock('@multi-tenant/shared', () => ({
    ...jest.requireActual('@multi-tenant/shared'),
    tokenService: {
        generateAccessToken: jest.fn().mockReturnValue('mock-access-token'),
        generateRefreshToken: jest.fn().mockReturnValue('mock-refresh-token'),
    }
}));

describe('AuthService', () => {
    let service: AuthService;

    beforeEach(() => {
        service = new AuthService(mockRepo);
        jest.clearAllMocks();
    });

    describe('login', () => {
        it('should login successfully with valid credentials', async () => {
            const mockUser = { id: 1, email: 'test@example.com', passwordHash: 'hashed', isSystemAdmin: false };
            (mockRepo.findByEmail as jest.Mock).mockResolvedValue(mockUser);
            (bcrypt.compare as jest.Mock).mockResolvedValue(true);

            const result = await service.login('test@example.com', 'password');

            expect(result).toHaveProperty('accessToken', 'mock-access-token');
            expect(result).toHaveProperty('refreshToken', 'mock-refresh-token');
            expect(result.user.email).toBe('test@example.com');
        });

        it('should throw UnauthorizedError with invalid password', async () => {
            const mockUser = { id: 1, email: 'test@example.com', passwordHash: 'hashed' };
            (mockRepo.findByEmail as jest.Mock).mockResolvedValue(mockUser);
            (bcrypt.compare as jest.Mock).mockResolvedValue(false);

            await expect(service.login('test@example.com', 'wrongpass'))
                .rejects.toThrow(UnauthorizedError);
        });

        it('should throw UnauthorizedError with non-existent user', async () => {
            (mockRepo.findByEmail as jest.Mock).mockResolvedValue(null);

            await expect(service.login('unknown@example.com', 'password'))
                .rejects.toThrow(UnauthorizedError);
        });
    });
});
