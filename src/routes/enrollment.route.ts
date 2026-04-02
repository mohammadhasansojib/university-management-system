import { Router } from "express";
import enrollmentController from "../controllers/enrollment.controller";

const router = Router();

router.post("/auth/enrollments", enrollmentController.createEnrollment);

router.get("/auth/enrollments", enrollmentController.getAllEnrollments);

router.get("/auth/enrollments/:id", enrollmentController.getEnrollmentById);

router.get(
  "/auth/enrollments/student/:studentid",
  enrollmentController.getEnrollmentsByStudentId
);

router.get(
  "/auth/enrollments/course/:coursecode",
  enrollmentController.getEnrollmentsByCourseCode
);

export default router;