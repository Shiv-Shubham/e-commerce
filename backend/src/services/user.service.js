import prisma from "../config/db.js";
import bcrypt from "bcrypt";

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id: Number(id) },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const createUser = async (data) => {
  const { name, email, password, role } = data;
  
  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });
  
  if (existingUser) {
    throw new Error("User with this email already exists");
  }
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  return prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const updateUser = async (id, data) => {
  const { name, email, password, role } = data;
  const updateData = {};
  
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (role) updateData.role = role;
  
  // Hash password if provided
  if (password) {
    updateData.password = await bcrypt.hash(password, 10);
  }
  
  // Check if email is being changed and if it's already taken
  if (email) {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    
    if (existingUser && existingUser.id !== Number(id)) {
      throw new Error("Email already in use by another user");
    }
  }
  
  return prisma.user.update({
    where: { id: Number(id) },
    data: updateData,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const deleteUser = async (id) => {
  // Check if user exists
  const user = await prisma.user.findUnique({
    where: { id: Number(id) },
  });
  
  if (!user) {
    throw new Error("User not found");
  }
  
  return prisma.user.delete({
    where: { id: Number(id) },
  });
};

