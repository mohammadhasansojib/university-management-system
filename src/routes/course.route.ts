import { Router } from "express";
import courseController from "../controllers/course.controller";

const router = Router();

router.post("/auth/courses", courseController.createCourse);
router.get("/auth/courses", courseController.getAllCourses);
router.get("/auth/courses/:id", courseController.getCourseById);

export default router;