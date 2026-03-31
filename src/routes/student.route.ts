import express from "express"
import Student from "../controllers/student.controller"

const route = express.Router();

route.get("/auth/students", Student.getAllStudent)
route.get("/auth/students/:id", Student.getStudent)
route.post("/auth/students", Student.createStudent)

export default route;