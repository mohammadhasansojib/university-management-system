import { Router } from "express";
import studentController from "../controllers/student.controller";

const router = Router();

router.post("/auth/students", studentController.registerStudent);
router.get("/auth/students", studentController.getAllStudents);
router.get("/auth/students/:id", studentController.getStudentById);

export default router;