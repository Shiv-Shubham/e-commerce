import prisma from "../config/db.js";

export const addToCart = async (userId, productId, quantity = 1) => {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new Error("Product not found");

  const existingItem = await prisma.cartItem.findFirst({
    where: { userId, productId },
  });

  if (existingItem) {
    return prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
    });
  }

  return prisma.cartItem.create({
    data: { userId, productId, quantity },
  });
};

export const getCart = async (userId) => {
  return prisma.cartItem.findMany({
    where: { userId },
    include: { product: true },
  });
};

export const removeFromCart = async (userId, productId) => {
  return prisma.cartItem.deleteMany({
    where: { userId, productId },
  });
};

export const clearCart = async (userId) => {
  return prisma.cartItem.deleteMany({ where: { userId } });
};
