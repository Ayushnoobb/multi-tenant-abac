import { Model, DataTypes, Sequelize } from 'sequelize';

export interface VendorUserAttributes {
    id: string;
    email: string;
    vendorId: string;
    roles: string[]; // JSONB roles
    createdAt?: Date;
    updatedAt?: Date;
}

export class VendorUser extends Model<VendorUserAttributes> implements VendorUserAttributes {
    public id!: string;
    public email!: string;
    public vendorId!: string;
    public roles!: string[];
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static initModel(sequelize: Sequelize): void {
        VendorUser.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true,
                },
                email: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    validate: { isEmail: true }
                },
                vendorId: {
                    type: DataTypes.UUID,
                    allowNull: false,
                },
                roles: {
                    type: DataTypes.JSONB,
                    defaultValue: [],
                },
            },
            {
                sequelize,
                tableName: 'vendor_users',
                timestamps: true,
                indexes: [
                    {
                        // Unique email per Vendor? Or globally in tenant?
                        // Usually email should be unique per tenant map, but let's say per vendor for now as vendors are isolated.
                        // Safest is unique per tenant DB.
                        fields: ['email'],
                        unique: true
                    }
                ]
            }
        );
    }
}
