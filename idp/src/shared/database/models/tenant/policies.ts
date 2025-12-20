import { Model, DataTypes, Sequelize } from 'sequelize';

export interface PolicyAttributes {
    id: string;
    roleId: string; // The Role this policy applies to
    rule: any; // JSON logic rule, e.g. { "var": "branch_count", "<": 1 }
    name?: string; // Descriptive name e.g. "Max 1 Branch"
    createdAt?: Date;
    updatedAt?: Date;
}

export class Policy extends Model<PolicyAttributes> implements PolicyAttributes {
    public id!: string;
    public roleId!: string;
    public rule!: any;
    public name!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        Policy.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true,
                },
                roleId: {
                    type: DataTypes.UUID,
                    allowNull: false,
                },
                rule: {
                    type: DataTypes.JSONB,
                    allowNull: false,
                },
                name: {
                    type: DataTypes.STRING,
                    allowNull: true
                }
            },
            {
                sequelize,
                tableName: 'policies',
                timestamps: true,
            }
        );
    }
}
