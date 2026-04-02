import { prisma } from "../lib/prisma";
import { generateUniqueId } from "../utils/generateUniqueId";

type CreateTeacherPayload = {
  name: string;
  email: string;
  password: string;
  departmentId: number;
};

const createTeacher = async (payload: CreateTeacherPayload) => {
  const { name, email, password, departmentId } = payload;
  const teacherId = generateUniqueId();

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.users.create({
      data: { name, email, password, role: "TEACHER" },
    });

    const teacher = await tx.teachers.create({
      data: {
        teacherid: teacherId,
        userid: user.id,
        departmentid: departmentId,
      },
      include: { users: true, departments: true },
    });

    return teacher;
  });

  return result;
};

const getAllTeachers = async () => {
  return prisma.teachers.findMany({ include: { users: true, departments: true } });
};

const getTeacherById = async (id: number) => {
  return prisma.teachers.findUnique({ where: { id }, include: { users: true, departments: true } });
};

export default { createTeacher, getAllTeachers, getTeacherById };