import { Request, Response } from "express";
import teacherService from "../services/teacher.service";

const registerTeacher = async (req: Request, res: Response) => {
  const result = await teacherService.createTeacher(req.body);

  res.status(201).json({
    success: true,
    message: "Teacher created successfully",
    data: result,
  });
};

const getAllTeachers = async (req: Request, res: Response) => {
  const result = await teacherService.getAllTeachers();

  res.status(200).json({
    success: true,
    message: "Teachers retrieved successfully",
    data: result,
  });
};

const getTeacherById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const result = await teacherService.getTeacherById(id);

  res.status(200).json({
    success: true,
    message: "Teacher retrieved successfully",
    data: result,
  });
};

export default {
  registerTeacher,
  getAllTeachers,
  getTeacherById,
};