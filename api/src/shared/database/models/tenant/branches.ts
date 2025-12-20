import { Model, DataTypes, Sequelize } from 'sequelize';

export interface BranchAttributes {
    id: string;
    name: string;
    address?: string;
    isHead: boolean; // Only one branch can be head
    createdAt?: Date;
    updatedAt?: Date;
}

export class Branch extends Model<BranchAttributes> implements BranchAttributes {
    public id!: string;
    public name!: string;
    public address!: string;
    public isHead!: boolean;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        Branch.init(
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
                address: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                isHead: {
                    type: DataTypes.BOOLEAN,
                    defaultValue: false,
                },
            },
            {
                sequelize,
                tableName: 'branches',
                timestamps: true,
            }
        );
    }
}
