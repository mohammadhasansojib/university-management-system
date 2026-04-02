import { Request, Response } from "express";
import studentService from "../services/student.service";

const registerStudent = async (req: Request, res: Response) => {
  const result = await studentService.createStudent(req.body);

  res.status(201).json({
    success: true,
    message: "Student created successfully",
    data: result,
  });
};

const getAllStudents = async (req: Request, res: Response) => {
  const result = await studentService.getAllStudents();

  res.status(200).json({
    success: true,
    message: "Students retrieved successfully",
    data: result,
  });
};

const getStudentById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const result = await studentService.getStudentById(id);

  res.status(200).json({
    success: true,
    message: "Student retrieved successfully",
    data: result,
  });
};

export default {
  registerStudent,
  getAllStudents,
  getStudentById,
};