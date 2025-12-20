import bcrypt from 'bcryptjs';
import { tokenService, AppError, UnauthorizedError } from '@multi-tenant/shared';
import { AuthRepository } from './auth.repo';

export class AuthService {
    constructor(private repo: AuthRepository) { }

    async login(email: string, pass: string) {
        const user = await this.repo.findByEmail(email);
        if (!user) throw new UnauthorizedError('Invalid credentials');

        const valid = await bcrypt.compare(pass, user.passwordHash);
        if (!valid) throw new UnauthorizedError('Invalid credentials');

        const payload = {
            userId: user.id,
            tenantId: 'SYSTEM',
            tenantType: 'ORG' as const,
            globalRole: user.isSystemAdmin ? 'SYSTEM_ADMIN' : 'USER'
        };

        const accessToken = tokenService.generateAccessToken(payload);
        const refreshToken = tokenService.generateRefreshToken(payload);

        return { accessToken, refreshToken, user: { id: user.id, email: user.email } };
    }

    async register(email: string, pass: string) {
        const existing = await this.repo.findByEmail(email);
        if (existing) throw new AppError('User already exists', 400);

        const hashedPassword = await bcrypt.hash(pass, 10);
        return this.repo.create({
            email,
            passwordHash: hashedPassword,
            isSystemAdmin: false
        });
    }
}
