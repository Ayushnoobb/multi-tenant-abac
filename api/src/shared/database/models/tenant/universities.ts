import { Model, DataTypes, Sequelize } from 'sequelize';

// --- Student Model ---
export class Student extends Model {
    public id!: string;
    public name!: string;

    static initModel(sequelize: Sequelize) {
        Student.init({
            id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
            name: { type: DataTypes.STRING, allowNull: false },
        }, { sequelize, tableName: 'students', timestamps: true });
    }
}

// --- Course Model ---
export class Course extends Model {
    public id!: string;
    public title!: string;
    public credits!: number;

    static initModel(sequelize: Sequelize) {
        Course.init({
            id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
            title: { type: DataTypes.STRING, allowNull: false },
            credits: { type: DataTypes.INTEGER, defaultValue: 1 },
        }, { sequelize, tableName: 'courses', timestamps: true });
    }
}

// --- StudentCourse Pivot Model ---
export class StudentCourse extends Model {
    public studentId!: string;
    public courseId!: string;
    public grade?: string; // Example: Pivot table user data

    static initModel(sequelize: Sequelize) {
        StudentCourse.init({
            studentId: { type: DataTypes.UUID, primaryKey: true },
            courseId: { type: DataTypes.UUID, primaryKey: true },
            grade: { type: DataTypes.STRING, allowNull: true }
        }, { sequelize, tableName: 'student_courses', timestamps: true });
    }
}
