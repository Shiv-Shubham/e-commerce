import prisma from "../config/db.js";

export const createProduct = async (data, userId) => {
  return prisma.product.create({
    data: {
      ...data,
      userId,
    },
  });
};

export const getProducts = async () => {
  return prisma.product.findMany({
    include: { category: true, user: true },
  });
};

export const getProductById = async (id) => {
  return prisma.product.findUnique({
    where: { id: Number(id) },
    include: { category: true, user: true },
  });
};

export const updateProduct = async (id, data) => {
  return prisma.product.update({
    where: { id: Number(id) },
    data,
  });
};

export const deleteProduct = async (id) => {
  return prisma.product.delete({ where: { id: Number(id) } });
};
