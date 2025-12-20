import jwt from 'jsonwebtoken';
import { AppError } from '../utils/appError';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-in-prod';
const JWT_EXPIRES_IN = '1h';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'super-refresh-secret';
const REFRESH_EXPIRES_IN = '7d';

export interface TokenPayload {
    userId: string;
    tenantId: string;
    tenantType: 'ORG' | 'VENDOR';
    globalRole: string; // 'SYSTEM_ADMIN' | 'TENANT_ADMIN' | 'USER'
}

class TokenService {

    public generateAccessToken(payload: TokenPayload): string {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    }

    public generateRefreshToken(payload: TokenPayload): string {
        return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES_IN });
    }

    public verifyAccessToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, JWT_SECRET) as TokenPayload;
        } catch (error) {
            throw new AppError('Invalid or expired access token', 401);
        }
    }

    public verifyRefreshToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, REFRESH_SECRET) as TokenPayload;
        } catch (error) {
            throw new AppError('Invalid or expired refresh token', 401);
        }
    }
}

export const tokenService = new TokenService();
