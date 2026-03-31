import express from "express"
import Result from "../controllers/result.controller"

const route = express.Router();

route.get("/auth/results", Result.getAllResult)
route.get("/auth/results/:id", Result.getResult)
route.post("/auth/results", Result.createResult)

export default route;