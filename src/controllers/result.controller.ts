import { Request, Response } from "express";
import resultService from "../services/result.service";

const createResult = async (req: Request, res: Response) => {
  try {
    const result = await resultService.createResult(req.body);

    res.status(201).json({
      success: true,
      message: "Result created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllResults = async (req: Request, res: Response) => {
  try {
    const result = await resultService.getAllResults(req.query as any);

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

const getResultById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const result = await resultService.getResultById(id);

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

const getResultsByStudentId = async (req: Request, res: Response) => {
  try {
    const { studentid } = req.params;

    const result = await resultService.getResultsByStudentId(studentid as string);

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

const getResultsByCourseCode = async (req: Request, res: Response) => {
  try {
    const { coursecode } = req.params;

    const result = await resultService.getResultsByCourseCode(coursecode as string);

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
  createResult,
  getAllResults,
  getResultById,
  getResultsByStudentId,
  getResultsByCourseCode,
};