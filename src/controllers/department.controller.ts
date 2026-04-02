import { Request, Response } from "express";
import departmentService from "../services/department.service";

const createDepartment = async (req: Request, res: Response) => {
  const result = await departmentService.createDepartment(req.body);

  res.status(201).json({
    success: true,
    message: "Department created successfully",
    data: result,
  });
};

const getAllDepartments = async (req: Request, res: Response) => {
  const result = await departmentService.getAllDepartments();

  res.status(200).json({
    success: true,
    message: "Departments retrieved successfully",
    data: result,
  });
};

const getDepartmentById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const result = await departmentService.getDepartmentById(id);

  res.status(200).json({
    success: true,
    message: "Department retrieved successfully",
    data: result,
  });
};

export default {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
};