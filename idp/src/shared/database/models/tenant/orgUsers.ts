import { Model, DataTypes, Sequelize } from 'sequelize';

export interface OrgUserAttributes {
    id: string;
    email: string;
    branchId: string;
    roles: string[]; // Denormalized role names/IDs for quick checks, or strict link? Plan said JSON roles.
    // Actually plan said "roles (JSON)".
    // But we also have RBAC tables. Let's keep JSON for cache or simple mapping.
    // Updating to use Role relation properly is better for "Production Grade".
    // But detailed plan said: "OrgUser: id, email, roles (JSON), branch_id".
    // Let's stick to JSON for flexibility as per plan, but also add Relation support later.
    createdAt?: Date;
    updatedAt?: Date;
}

export class OrgUser extends Model<OrgUserAttributes> implements OrgUserAttributes {
    public id!: string;
    public email!: string;
    public branchId!: string;
    public roles!: string[];
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        OrgUser.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true,
                },
                email: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    validate: { isEmail: true },
                },
                branchId: {
                    type: DataTypes.UUID,
                    allowNull: false,
                },
                roles: {
                    type: DataTypes.JSONB, // Stores array of role IDs or codes
                    defaultValue: [],
                }
            },
            {
                sequelize,
                tableName: 'org_users',
                timestamps: true,
                indexes: [
                    {
                        fields: ['email'],
                        unique: true
                    }
                ]
            }
        );
    }
}
