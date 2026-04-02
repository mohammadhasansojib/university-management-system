import { Router } from "express";
import departmentController from "../controllers/department.controller";

const router = Router();

router.post("/auth/departments", departmentController.createDepartment);
router.get("/auth/departments", departmentController.getAllDepartments);
router.get("/auth/departments/:id", departmentController.getDepartmentById);

export default router;