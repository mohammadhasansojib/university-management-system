import { prisma } from "../lib/prisma";
import { generateUniqueId } from "../utils/generateUniqueId";

type CreateStudentPayload = {
  name: string;
  email: string;
  password: string;
  departmentId: number;
  semester: string;
};

const createStudent = async (payload: CreateStudentPayload) => {
  const { name, email, password, departmentId, semester } = payload;
  const studentId = generateUniqueId();

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.users.create({
      data: { name, email, password, role: "STUDENT" },
    });

    const student = await tx.students.create({
      data: {
        studentid: studentId,
        userid: user.id,
        departmentid: departmentId,
        semester,
      },
      include: { users: true, departments: true },
    });

    return student;
  });

  return result;
};

const getAllStudents = async () => {
  return prisma.students.findMany({ include: { users: true, departments: true } });
};

const getStudentById = async (id: number) => {
  return prisma.students.findUnique({ where: { id }, include: { users: true, departments: true } });
};

export default { createStudent, getAllStudents, getStudentById };