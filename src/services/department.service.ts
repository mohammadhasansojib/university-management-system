import { prisma } from "../lib/prisma";

type CreateDepartmentPayload = {
  name: string;
};

const createDepartment = async (payload: CreateDepartmentPayload) => {
  const { name } = payload;

  const department = await prisma.departments.create({
    data: { name },
  });

  return department;
};

const getAllDepartments = async () => {
  return prisma.departments.findMany();
};

const getDepartmentById = async (id: number) => {
  return prisma.departments.findUnique({
    where: { id },
  });
};

export default {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
};