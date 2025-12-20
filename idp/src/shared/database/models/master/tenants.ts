import { Model, DataTypes, Sequelize } from 'sequelize';

export interface TenantAttributes {
    id: string;
    name: string; // Internal name
    domains: string[]; // ['org.app.com', 'custom.com']
    type: 'ORG' | 'VENDOR';
    status: 'ACTIVE' | 'SUSPENDED' | 'ARCHIVED';
    dbName: string; // The specific DB name for this tenant e.g. "tenant_123"
    ownerUserId: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export class Tenant extends Model<TenantAttributes> implements TenantAttributes {
    public id!: string;
    public name!: string;
    public domains!: string[];
    public type!: 'ORG' | 'VENDOR';
    public status!: 'ACTIVE' | 'SUSPENDED' | 'ARCHIVED';
    public dbName!: string;
    public ownerUserId!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        Tenant.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true,
                },
                name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                domains: {
                    type: DataTypes.ARRAY(DataTypes.STRING),
                    allowNull: false,
                    defaultValue: [],
                },
                type: {
                    type: DataTypes.ENUM('ORG', 'VENDOR'),
                    allowNull: false,
                },
                status: {
                    type: DataTypes.ENUM('ACTIVE', 'SUSPENDED', 'ARCHIVED'),
                    defaultValue: 'ACTIVE',
                },
                dbName: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    unique: true,
                },
                ownerUserId: {
                    type: DataTypes.UUID,
                    allowNull: false,
                },
            },
            {
                sequelize,
                tableName: 'tenants',
                timestamps: true,
                indexes: [
                    {
                        unique: false,
                        fields: ['domains'],
                        using: 'gin', // PostgreSQL specific for array containment checks
                    }
                ]
            }
        );
    }
}
