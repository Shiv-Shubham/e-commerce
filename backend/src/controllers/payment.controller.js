import Stripe from "stripe";
import prisma from "../config/db.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch cart items from database
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Calculate total amount
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    // Line items transformation for Stripe
    const lineItems = cartItems.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.product.name,
        },
        unit_amount: Math.round(item.product.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    // Save order initially with status = PENDING
    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        paymentStatus: "PENDING",
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
        },
      },
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
        success_url: process.env.FRONTEND_URL + "/success?orderId=" + order.id,
        cancel_url: process.env.FRONTEND_URL + "/cancel",
      metadata: {
        orderId: order.id.toString(),
      },
    });

    return res.json({ url: session.url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Checkout create failed", error });
  }
};