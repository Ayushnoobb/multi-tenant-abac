import { authenticate } from './auth';
import { Request, Response, NextFunction } from 'express';
import { tokenService } from '@multi-tenant/shared';

// Mock Dependencies
jest.mock('@multi-tenant/shared', () => ({
    ...jest.requireActual('@multi-tenant/shared'),
    tokenService: {
        verifyAccessToken: jest.fn(),
    }
}));

describe('Auth Middleware', () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let next: NextFunction;

    beforeEach(() => {
        mockReq = {
            headers: {},
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as unknown as Response;
        next = jest.fn();
    });

    it('should return 401 if no token provided', () => {
        authenticate(mockReq as Request, mockRes as Response, next);
        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(mockRes.json).toHaveBeenCalledWith({ error: 'No token provided' });
    });

    it('should call next() if token is valid', () => {
        mockReq.headers = { authorization: 'Bearer valid-token' };

        const mockPayload = { userId: '1', tenantId: 't1', globalRole: 'USER' };
        (tokenService.verifyAccessToken as jest.Mock).mockReturnValue(mockPayload);

        authenticate(mockReq as Request, mockRes as Response, next);

        expect(tokenService.verifyAccessToken).toHaveBeenCalledWith('valid-token');
        expect((mockReq as any).user).toEqual(mockPayload);
        expect(next).toHaveBeenCalled();
    });

    it('should return 401 if token is invalid', () => {
        mockReq.headers = { authorization: 'Bearer invalid-token' };
        (tokenService.verifyAccessToken as jest.Mock).mockImplementation(() => {
            throw new Error('Invalid token');
        });

        authenticate(mockReq as Request, mockRes as Response, next);

        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });
});
