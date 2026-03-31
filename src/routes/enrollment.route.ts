import express from "express"
import Enrollment from "../controllers/enrollment.controller"

const route = express.Router();

route.get("/auth/enrollments", Enrollment.getAllEnrollment)
route.get("/auth/enrollments/:id", Enrollment.getEnrollment)
route.post("/auth/enrollments", Enrollment.createEnrollment)

export default route;