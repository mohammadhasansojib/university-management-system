import { prisma } from "../lib/prisma";
import { generateCourseCode } from "../utils/generateCourseCode";

type CreateCoursePayload = {
  coursename: string;
  departmentid: number;
  credits: number;
};

const createCourse = async (payload: CreateCoursePayload) => {
  const { coursename, departmentid, credits } = payload;

  const coursecode = await generateCourseCode(departmentid);

  const course = await prisma.courses.create({
    data: {
      coursename,
      departmentid,
      credits,
      coursecode,
    },
    include: {
      departments: true,
    },
  });

  return course;
};

const getAllCourses = async () => {
  return prisma.courses.findMany({
    include: {
      departments: true,
    },
  });
};

const getCourseById = async (id: number) => {
  return prisma.courses.findUnique({
    where: { id },
    include: { departments: true },
  });
};

export default { createCourse, getAllCourses, getCourseById };