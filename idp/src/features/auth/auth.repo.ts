import { User } from '@multi-tenant/shared';

export class AuthRepository {
    async findByEmail(email: string) {
        return User.findOne({ where: { email } });
    }

    async create(data: any) {
        return User.create(data);
    }
}
