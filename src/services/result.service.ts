import { prisma } from "../lib/prisma";
import { calculateGrade } from "../utils/calculateGrade"

const createResult = async (payload: {
  studentid: string;
  coursecode: string;
  marks: number;
  grade?: string;
}) => {
  if (payload.marks < 0 || payload.marks > 100) {
    throw new Error("Marks must be between 0 and 100");
  }

  const result = await prisma.$transaction(async (tx) => {
    const student = await tx.students.findUnique({
      where: { studentid: payload.studentid },
    });

    if (!student) throw new Error("Student not found");

    const course = await tx.courses.findUnique({
      where: { coursecode: payload.coursecode },
    });

    if (!course) throw new Error("Course not found");

    const finalGrade = payload.grade
      ? payload.grade
      : calculateGrade(payload.marks);

    const createdResult = await tx.result.create({
      data: {
        studentid: student.id,
        courseid: course.id,
        marks: payload.marks,
        grade: finalGrade,
      },
    });

    return createdResult;
  });

  return result;
};

const getAllResults = async (query: {
  studentid?: string;
  coursecode?: string;
}) => {
  if (query.studentid && query.coursecode) {
    const student = await prisma.students.findUnique({
      where: { studentid: query.studentid },
    });

    if (!student) throw new Error("Student not found");

    const course = await prisma.courses.findUnique({
      where: { coursecode: query.coursecode },
    });

    if (!course) throw new Error("Course not found");

    return await prisma.result.findFirst({
      where: {
        studentid: student.id,
        courseid: course.id,
      },
    });
  }

  return await prisma.result.findMany();
};

const getResultById = async (id: number) => {
  const result = await prisma.result.findUnique({
    where: { id },
  });

  if (!result) throw new Error("Result not found");

  return result;
};

const getResultsByStudentId = async (studentid: string) => {
  const student = await prisma.students.findUnique({
    where: { studentid },
  });

  if (!student) throw new Error("Student not found");

  return await prisma.result.findMany({
    where: { studentid: student.id },
  });
};

const getResultsByCourseCode = async (coursecode: string) => {
  const course = await prisma.courses.findUnique({
    where: { coursecode },
  });

  if (!course) throw new Error("Course not found");

  return await prisma.result.findMany({
    where: { courseid: course.id },
  });
};

export default {
  createResult,
  getAllResults,
  getResultById,
  getResultsByStudentId,
  getResultsByCourseCode,
};