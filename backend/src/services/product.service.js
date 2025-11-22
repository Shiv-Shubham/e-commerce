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
  const productId = Number(id);
  
  // Delete all related records first
  // 1. Delete all CartItems that reference this product
  await prisma.cartItem.deleteMany({
    where: { productId },
  });
  
  // 2. Delete all ProductImages that reference this product
  await prisma.productImage.deleteMany({
    where: { productId },
  });
  
  // 3. Delete all OrderItems that reference this product
  // Note: This will remove the product from order history
  // If you want to keep order history, you'd need to modify the schema
  // to allow null productId in OrderItem or use a different approach
  await prisma.orderItem.deleteMany({
    where: { productId },
  });
  
  // 4. Now delete the product itself
  return prisma.product.delete({ where: { id: productId } });
};
