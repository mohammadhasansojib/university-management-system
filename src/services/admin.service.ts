import {prisma} from "../../lib/prisma";

type CreateAdminPayload = {
  name: string;
  email: string;
  password: string;
};

const createAdmin = async (payload: CreateAdminPayload) => {
  const { name, email, password } = payload;

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.users.create({
      data: {
        name,
        email,
        password,
        role: "ADMIN",
      },
    });

    const admin = await tx.admins.create({
      data: {
        userid: user.id,
      },
      include: {
        users: true,
      },
    });

    return admin;
  }, {
    maxWait: 5000,
    timeout: 10000,
  });

  return result;
};

const getAllAdmins = async () => {
  const admins = await prisma.admins.findMany({
    include: {
      users: true,
    },
  });

  return admins;
};

const getAdminById = async (id: number) => {
  const admin = await prisma.admins.findUnique({
    where: {
      id,
    },
    include: {
      users: true,
    },
  });

  return admin;
};

export default {
    createAdmin,
    getAllAdmins,
    getAdminById
}