import express from "express"
import Department from "../controllers/department.controller"

const route = express.Router();

route.get("/auth/departments", Department.getAllDepartment)
route.get("/auth/departments/:id", Department.getDepartment)
route.post("/auth/departments", Department.createDepartment)

export default route;