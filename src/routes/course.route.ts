import express from "express"
import Course from "../controllers/course.controller"

const route = express.Router();

route.get("/auth/courses", Course.getAllCourse)
route.get("/auth/courses/:id", Course.getCourse)
route.post("/auth/courses", Course.createCourse)

export default route;