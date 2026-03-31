import { Router } from "express";
import adminController from "../controllers/admin.controller";

const router = Router();

router.post("/auth/admins", adminController.registerAdmin);
router.get("/auth/admins", adminController.getAllAdmins);
router.get("/auth/admins/:id", adminController.getAdminById);

export default router;