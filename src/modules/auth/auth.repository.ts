import { prisma } from "../../config/prisma";

const createUser = async (payload: any) => {
  return prisma.user.create({
    data: payload,
  });
};

const findUserByEmail = async (email: string) => {
  return prisma.user.findFirst({
    where: {
      email,
      deletedAt: null,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
};

const findByUserId = async (id: string) => {
  return prisma.user.findFirst({
    where: { id, deletedAt: null },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });
};

const updateUser = async (id: string, payload: any) => {
  return prisma.user.update({
    where: { id, deletedAt: null },
    data: payload,
  });
};

const softDeleteUser = async (id: string) => {
  return prisma.user.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });
};
export const UserRepo = {
  createUser,
  findUserByEmail,
  findByUserId,
  updateUser,
  softDeleteUser,
};
