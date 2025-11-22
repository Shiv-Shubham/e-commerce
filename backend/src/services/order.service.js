import prisma from "../config/db.js";

export const createOrder = async (userId) => {
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: { product: true },
  });

  if (cartItems.length === 0) throw new Error("Cart is empty");

  let total = 0;
  for (const item of cartItems) {
    if (item.quantity > item.product.stock)
      throw new Error(`Not enough stock for ${item.product.name}`);

    total += item.product.price * item.quantity;
  }

  const order = await prisma.order.create({
    data: {
      userId,
      totalAmount: total,
      items: {
        create: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
        })),
      },
    },
    include: { items: true },
  });

  // Update stock
  for (const item of cartItems) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: item.product.stock - item.quantity },
    });
  }

  // Clear cart
  await prisma.cartItem.deleteMany({ where: { userId } });

  return order;
};

export const getUserOrders = async (userId) => {
  return prisma.order.findMany({
    where: { userId },
    include: { items: { include: { product: true } } },
  });
};

export const getAllOrders = async () => {
  return prisma.order.findMany({
    include: { items: { include: { product: true } }, user: true },
  });
};
