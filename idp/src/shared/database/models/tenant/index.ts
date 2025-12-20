import { Sequelize } from 'sequelize';
import { Branch } from './branches';
import { OrgUser } from './orgUsers';
import { Vendor } from './vendors';
import { VendorUser } from './vendorUsers';
import { Role, Permission, RolePermission } from './rbac';
import { Policy } from './policies';
import { Lead } from './leads';
import { Student, Course, StudentCourse } from './universities';

export { Branch, OrgUser, Vendor, VendorUser, Role, Permission, RolePermission, Policy, Lead, Student, Course, StudentCourse };

export function initTenantModels(sequelize: Sequelize) {
    // 1. Init Models
    Branch.initModel(sequelize);
    OrgUser.initModel(sequelize);
    Vendor.initModel(sequelize);
    VendorUser.initModel(sequelize);
    Role.initModel(sequelize);
    Permission.initModel(sequelize);
    RolePermission.initModel(sequelize);
    Policy.initModel(sequelize);
    Lead.initModel(sequelize);
    Student.initModel(sequelize);
    Course.initModel(sequelize);
    StudentCourse.initModel(sequelize);

    // 2. Define Associations

    // OrgUser -> Branch
    Branch.hasMany(OrgUser, { foreignKey: 'branchId' });
    OrgUser.belongsTo(Branch, { foreignKey: 'branchId' });

    // Vendor -> VendorUser
    Vendor.hasMany(VendorUser, { foreignKey: 'vendorId' });
    VendorUser.belongsTo(Vendor, { foreignKey: 'vendorId' });

    // RBAC Relations
    Role.belongsToMany(Permission, { through: RolePermission, foreignKey: 'roleId', otherKey: 'permissionId' });
    Permission.belongsToMany(Role, { through: RolePermission, foreignKey: 'permissionId', otherKey: 'roleId' });

    // ABAC: Role -> Policy
    Role.hasMany(Policy, { foreignKey: 'roleId' });
    Policy.belongsTo(Role, { foreignKey: 'roleId' });

    // University Pivot
    Student.belongsToMany(Course, { through: StudentCourse, foreignKey: 'studentId', otherKey: 'courseId' });
    Course.belongsToMany(Student, { through: StudentCourse, foreignKey: 'courseId', otherKey: 'studentId' });

    // Pivot Access Pattern (if specific pivot access needed)
    // Student.hasMany(StudentCourse);
    // Course.hasMany(StudentCourse);

    // Note: OrgUser.roles and VendorUser.roles are currently JSON arrays matchings Role.name or Role.id.
    // We can add formal foreign keys if we switch to a Join Table for UserRoles, 
    // but for now strict "JSON roles" as per plan is maintained.
    // Ideally, we'd do: User.belongsToMany(Role) but plan explicitly asked for JSON roles for simpler/faster user object hydration.
}
