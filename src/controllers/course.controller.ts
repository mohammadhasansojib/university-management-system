import { Request, Response } from "express";
import courseService from "../services/course.service";

const createCourse = async (req: Request, res: Response) => {
  const result = await courseService.createCourse(req.body);

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    data: result,
  });
};

const getAllCourses = async (req: Request, res: Response) => {
  const result = await courseService.getAllCourses();

  res.status(200).json({
    success: true,
    message: "Courses retrieved successfully",
    data: result,
  });
};

const getCourseById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const result = await courseService.getCourseById(id);

  res.status(200).json({
    success: true,
    message: "Course retrieved successfully",
    data: result,
  });
};

export default { createCourse, getAllCourses, getCourseById };