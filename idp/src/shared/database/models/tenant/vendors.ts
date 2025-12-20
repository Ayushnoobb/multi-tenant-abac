import { Model, DataTypes, Sequelize } from 'sequelize';

export interface VendorAttributes {
    id: string;
    name: string;
    status: 'ACTIVE' | 'INACTIVE';
    createdAt?: Date;
    updatedAt?: Date;
}

export class Vendor extends Model<VendorAttributes> implements VendorAttributes {
    public id!: string;
    public name!: string;
    public status!: 'ACTIVE' | 'INACTIVE';
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        Vendor.init(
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
                status: {
                    type: DataTypes.ENUM('ACTIVE', 'INACTIVE'),
                    defaultValue: 'ACTIVE',
                },
            },
            {
                sequelize,
                tableName: 'vendors',
                timestamps: true,
            }
        );
    }
}
