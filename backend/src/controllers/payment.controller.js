import Stripe from "stripe";
import prisma from "../config/db.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const { cartItems, userId } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Line items transformation    
    const lineItems = cartItems.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    // Save order initially with status = PENDING
    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount: cartItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
        paymentStatus: "PENDING",
      },
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: "http://localhost:3000/success?orderId=" + order.id,
      cancel_url: "http://localhost:3000/cancel",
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
