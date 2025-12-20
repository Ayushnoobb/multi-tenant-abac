import { VendorRepository } from './vendor.repo';
import { VendorAttributes } from '@multi-tenant/shared';

export class VendorService {
    constructor(private repo: VendorRepository) { }

    async createVendor(data: Partial<VendorAttributes>) {
        return this.repo.create(data);
    }
}
