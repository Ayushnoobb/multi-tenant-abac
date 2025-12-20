import { Model, DataTypes, Sequelize } from 'sequelize';

export interface LeadAttributes {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'LOST' | 'WON';
    source?: string;
    assignedToUserId?: string; // OrgUser ID
    createdAt?: Date;
    updatedAt?: Date;
}

export class Lead extends Model<LeadAttributes> implements LeadAttributes {
    public id!: string;
    public firstName!: string;
    public lastName!: string;
    public email!: string;
    public status!: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'LOST' | 'WON';
    public source!: string;
    public assignedToUserId!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        Lead.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true,
                },
                firstName: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                lastName: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                email: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    validate: { isEmail: true }
                },
                status: {
                    type: DataTypes.ENUM('NEW', 'CONTACTED', 'QUALIFIED', 'LOST', 'WON'),
                    defaultValue: 'NEW',
                },
                source: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                assignedToUserId: {
                    type: DataTypes.UUID,
                    allowNull: true,
                }
            },
            {
                sequelize,
                tableName: 'leads',
                timestamps: true,
            }
        );
    }
}
