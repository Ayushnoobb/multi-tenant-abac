import { tokenService } from '../auth/tokenService';
import { TokenPayload } from '../auth/tokenService';

describe('TokenService', () => {
    const mockPayload: TokenPayload = {
        userId: 'user-123',
        tenantId: 'tenant-123',
        tenantType: 'ORG',
        globalRole: 'USER'
    };

    it('should generate a valid access token', () => {
        const token = tokenService.generateAccessToken(mockPayload);
        expect(token).toBeDefined();
        expect(typeof token).toBe('string');
    });

    it('should verify a valid access token', () => {
        const token = tokenService.generateAccessToken(mockPayload);
        const decoded = tokenService.verifyAccessToken(token);
        expect(decoded).toMatchObject(mockPayload);
    });

    it('should fail verifying an invalid token', () => {
        expect(() => {
            tokenService.verifyAccessToken('invalid-token');
        }).toThrow();
    });
});
