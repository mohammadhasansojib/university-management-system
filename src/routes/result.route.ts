import { Router } from "express";
import resultController from "../controllers/result.controller";

const router = Router();

router.post("/auth/results", resultController.createResult);

router.get("/auth/results", resultController.getAllResults);

router.get("/auth/results/:id", resultController.getResultById);

router.get(
  "/auth/results/student/:studentid",
  resultController.getResultsByStudentId
);

router.get(
  "/auth/results/course/:coursecode",
  resultController.getResultsByCourseCode
);

export default router;