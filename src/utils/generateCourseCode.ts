import { prisma } from "../lib/prisma";

export const generateCourseCode = async (departmentId: number): Promise<string> => {
  const department = await prisma.departments.findUnique({
    where: { id: departmentId },
  });

  if (!department) throw new Error("Department not found");

  const deptName = department.name.replace(/\s+/g, "").toUpperCase();
  const randomNumber = Math.floor(10000 + Math.random() * 90000); // 5-digit number

  return `${deptName}${randomNumber}`;
};