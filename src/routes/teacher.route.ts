import { Router } from "express";
import teacherController from "../controllers/teacher.controller";

const router = Router();

router.post("/auth/teachers", teacherController.registerTeacher);
router.get("/auth/teachers", teacherController.getAllTeachers);
router.get("/auth/teachers/:id", teacherController.getTeacherById);

export default router;