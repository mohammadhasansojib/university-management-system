import { prisma } from "../lib/prisma";

const createEnrollment = async (payload: {
  studentid: string;
  coursecode: string;
}) => {
  const result = await prisma.$transaction(async (tx) => {
    const student = await tx.students.findUnique({
      where: { studentid: payload.studentid },
    });

    if (!student) {
      throw new Error("Student not found");
    }

    const course = await tx.courses.findUnique({
      where: { coursecode: payload.coursecode },
    });

    if (!course) {
      throw new Error("Course not found");
    }

    const existingEnrollment = await tx.enrollments.findFirst({
      where: {
        studentid: student.id,
        courseid: course.id,
      },
    });

    if (existingEnrollment) {
      throw new Error("Student already enrolled in this course");
    }

    const enrollment = await tx.enrollments.create({
      data: {
        studentid: student.id,
        courseid: course.id,
      },
    });

    return enrollment;
  });

  return result;
};

const getAllEnrollments = async () => {
  return await prisma.enrollments.findMany();
};

const getEnrollmentById = async (id: number) => {
  const enrollment = await prisma.enrollments.findUnique({
    where: { id },
  });

  if (!enrollment) {
    throw new Error("Enrollment not found");
  }

  return enrollment;
};

const getEnrollmentsByStudentId = async (studentid: string) => {
  const student = await prisma.students.findUnique({
    where: { studentid },
  });

  if (!student) {
    throw new Error("Student not found");
  }

  return await prisma.enrollments.findMany({
    where: { studentid: student.id },
  });
};

const getEnrollmentsByCourseCode = async (coursecode: string) => {
  const course = await prisma.courses.findUnique({
    where: { coursecode },
  });

  if (!course) {
    throw new Error("Course not found");
  }

  return await prisma.enrollments.findMany({
    where: { courseid: course.id },
  });
};

export default {
  createEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  getEnrollmentsByStudentId,
  getEnrollmentsByCourseCode,
};