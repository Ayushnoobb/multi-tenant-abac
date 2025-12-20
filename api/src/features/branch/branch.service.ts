import { BranchRepository } from './branch.repo';
import { BranchAttributes, getPagination, getPagingData, buildWhereClause } from '@multi-tenant/shared';

export class BranchService {
    constructor(private repo: BranchRepository) { }

    async createBranch(data: Partial<BranchAttributes>) {
        return this.repo.create(data);
    }

    async listBranches(page: number, limit: number, query: any) {
        const { limit: l, offset } = getPagination(page, limit);
        const filters = buildWhereClause(query, ['name', 'address'], ['isHead']);
        const data = await this.repo.findAll(l, offset, filters);
        return getPagingData(data, page, l);
    }
}

