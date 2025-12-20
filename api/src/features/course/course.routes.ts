import { Request, Response, NextFunction, Router } from 'express';
import { Sequelize, ModelStatic } from 'sequelize';
import { Course, Student } from '@multi-tenant/shared';

// For brevity in this pivot example, implementing Controller + Routes in one file 
// (though strict modularity would separate them).

const router = Router();

// --- Controller Logic ---
const enrollStudent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const CourseModel = req.dbClient.models.Course as ModelStatic<Course>;
        const StudentModel = req.dbClient.models.Student as ModelStatic<Student>;

        const { courseId, studentId } = req.body;

        const course = await CourseModel.findByPk(courseId);
        const student = await StudentModel.findByPk(studentId);

        if (!course || !student) {
            return res.status(404).json({ error: 'Course or Student not found' });
        }

        // Magic method from BelongsToMany
        // @ts-ignore
        await course.addStudent(student, { through: { grade: 'In Progress' } });

        res.json({ message: 'Enrolled' });
    } catch (e) {
        next(e);
    }
};

const createCourse = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const CourseModel = req.dbClient.models.Course as ModelStatic<Course>;
        const course = await CourseModel.create(req.body);
        res.status(201).json(course);
    } catch (e) { next(e); }
};

const createStudent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const StudentModel = req.dbClient.models.Student as ModelStatic<Student>;
        const student = await StudentModel.create(req.body);
        res.status(201).json(student);
    } catch (e) { next(e); }
};

// --- Routes ---
router.post('/courses', createCourse);
router.post('/students', createStudent);
router.post('/enroll', enrollStudent);

export default router;
