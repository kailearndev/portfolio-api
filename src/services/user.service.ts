import { prisma } from "@/lib/prisma.js";
import { User } from "@/prisma/client.js";

const getUser = async () => {
  const user = await prisma.user.findFirst({
    include: {
      projects: true,
      work: true,
      skills: true,
      education: true,
      socialLinks: true,
    },
  });
  return user;
  // Implementation to get user by userId
};

const createUser = async (data: User) => {
  const newUser = await prisma.user.create({
    data,
  });
  return newUser;
  // Implementation to create a new user
};

const updateUser = async (userId: number, data: Partial<User>) => {
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data,
  });
  return updatedUser;
  // Implementation to update user by userId
};

const deleteUser = async (userId: number) => {
  await prisma.user.delete({
    where: { id: userId },
  });
  // Implementation to delete user by userId
};
const getUserById = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  return user;
};
export const UserService = {
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getUserById,
};
