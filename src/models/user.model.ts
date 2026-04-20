import { DataTypes, Model, Sequelize } from 'sequelize'
import { UserRole } from '../types/enums'

export class User extends Model {
    public id!: string
    public name!: string | null
    public email!: string | null
    public password!: string | null
    public role!: UserRole
    public mobile!: string | null
    public address!: string | null
    public is_deleted!: boolean
    public created_by!: string | null
    public updated_by!: string | null
    public deleted_by!: string | null
    public created_at!: Date
    public updated_at!: Date
    public deleted_at!: Date | null

    static initModel(connection: Sequelize): void {
        User.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true
                },
                name: {
                    type: DataTypes.STRING,
                    allowNull: true
                },
                email: {
                    type: DataTypes.STRING,
                    allowNull: true
                },
                role: {
                    type: DataTypes.ENUM(...Object.values(UserRole)),
                    allowNull: true
                },
                mobile: {
                    type: DataTypes.STRING,
                    allowNull: true
                },
                address: {
                    type: DataTypes.TEXT,
                    allowNull: true
                },
                password: {
                    type: DataTypes.STRING,
                    allowNull: true
                },
                is_deleted: {
                    type: DataTypes.BOOLEAN,
                    allowNull: false,
                    defaultValue: false
                },
                created_by: {
                    type: DataTypes.UUID,
                    allowNull: true
                },
                updated_by: {
                    type: DataTypes.UUID,
                    allowNull: true
                },
                deleted_by: {
                    type: DataTypes.UUID,
                    allowNull: true
                },
                deleted_at: {
                    type: DataTypes.DATE,
                    allowNull: true
                }
            },
            {
                tableName: 'users',
                sequelize: connection,
                freezeTableName: true,
                timestamps: true,
                createdAt: 'created_at',
                updatedAt: 'updated_at'
            }
        )
    }

    // static initAssociations(): void {
    // }

    // static initHooks(): void {
    // }
}

export default User

