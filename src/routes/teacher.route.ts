import express from "express"
import Teacher from "../controllers/teacher.controller"

const route = express.Router();

route.get("/auth/teachers", Teacher.getAllTeacher)
route.get("/auth/teachers/:id", Teacher.getTeacher)
route.post("/auth/teachers", Teacher.createTeacher)

export default route;