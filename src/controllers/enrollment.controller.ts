import { Request, Response } from "express";
import enrollmentService from "../services/enrollment.service";

const createEnrollment = async (req: Request, res: Response) => {
  try {
    const result = await enrollmentService.createEnrollment(req.body);

    res.status(201).json({
      success: true,
      message: "Enrollment created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllEnrollments = async (req: Request, res: Response) => {
  try {
    const result = await enrollmentService.getAllEnrollments();

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getEnrollmentById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const result = await enrollmentService.getEnrollmentById(id);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const getEnrollmentsByStudentId = async (req: Request, res: Response) => {
  try {
    const { studentid } = req.params;

    const result =
      await enrollmentService.getEnrollmentsByStudentId(studentid as string);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const getEnrollmentsByCourseCode = async (req: Request, res: Response) => {
  try {
    const { coursecode } = req.params;

    const result =
      await enrollmentService.getEnrollmentsByCourseCode(coursecode as string);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export default {
  createEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  getEnrollmentsByStudentId,
  getEnrollmentsByCourseCode,
};