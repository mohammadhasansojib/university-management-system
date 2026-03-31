import { Request, Response } from "express";
import adminService from "../services/admin.service";

const registerAdmin = async (req: Request, res: Response) => {
  const result = await adminService.createAdmin(req.body);

  res.status(201).json({
    success: true,
    message: "Admin created successfully",
    data: result,
  });
};

const getAllAdmins = async (req: Request, res: Response) => {
  const result = await adminService.getAllAdmins();

  res.status(200).json({
    success: true,
    message: "Admins retrieved successfully",
    data: result,
  });
};

const getAdminById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const result = await adminService.getAdminById(id);

  res.status(200).json({
    success: true,
    message: "Admin retrieved successfully",
    data: result,
  });
};

export default {
  registerAdmin,
  getAllAdmins,
  getAdminById,
};