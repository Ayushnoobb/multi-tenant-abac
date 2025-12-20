import { Sequelize } from 'sequelize';
import { Tenant } from './tenants';
import { User } from './users';

export { Tenant, User };

export function initMasterModels(sequelize: Sequelize) {
    Tenant.initModel(sequelize);
    User.initModel(sequelize);
    // Add associations here if any
}
