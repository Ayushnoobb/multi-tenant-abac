import { Model, DataTypes, Sequelize } from 'sequelize';

/** 
 * Role Model 
 * Defines a named role (e.g. 'ORG_ADMIN', 'BRANCH_MANAGER')
 * Scope: 'ORG' or 'VENDOR'
 */
export class Role extends Model {
    public id!: string;
    public name!: string;
    public type!: 'ORG' | 'VENDOR';

    static initModel(sequelize: Sequelize) {
        Role.init({
            id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
            name: { type: DataTypes.STRING, allowNull: false, unique: true }, // unique name? Maybe per type?
            type: { type: DataTypes.ENUM('ORG', 'VENDOR'), allowNull: false }
        }, { sequelize, tableName: 'roles', timestamps: true });
    }
}

/**
 * Permission Model
 * Defines atomic actions (e.g. 'BRANCH_CREATE', 'USER_READ')
 */
export class Permission extends Model {
    public id!: string;
    public slug!: string;
    public description!: string;

    static initModel(sequelize: Sequelize) {
        Permission.init({
            id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
            slug: { type: DataTypes.STRING, allowNull: false, unique: true },
            description: { type: DataTypes.STRING, allowNull: true }
        }, { sequelize, tableName: 'permissions', timestamps: true });
    }
}

/**
 * RolePermission Junction
 * Many-to-Many map
 */
export class RolePermission extends Model {
    static initModel(sequelize: Sequelize) {
        RolePermission.init({
            roleId: { type: DataTypes.UUID, primaryKey: true },
            permissionId: { type: DataTypes.UUID, primaryKey: true }
        }, { sequelize, tableName: 'role_permissions', timestamps: false });
    }
}
