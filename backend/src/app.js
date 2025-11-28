import express from 'express';
import cors from 'cors';
import Stripe from "stripe";
import {ENV} from "./config/env.js";
import prisma from "./config/db.js";
import authRoutes from './routes/routes.js';
import dbRoutes from "./routes/db.routes.js";
import categoryRoutes from './routes/category.routes.js';
import productRoutes from './routes/product.routes.js';
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import userRoutes from "./routes/user.routes.js";
import { securityHeaders, apiRateLimiter, authRateLimiter } from "./middleware/security.middleware.js";

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
app.use(cors({
  origin:  ["https://e-commerce-gamma-red-1fmxyqa0a0.vercel.app","http://localhost:5173"], // allow your frontend dev server
  credentials: true,               // allow cookies/auth headers
}));
app.options("*", cors());

// Security middleware
app.use(securityHeaders);
app.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.log(err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Event for successful payment
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    try {
      // Get order with items
      const order = await prisma.order.findUnique({
        where: { id: Number(orderId) },
        include: { items: { include: { product: true } } },
      });

      if (order) {
        // Update order payment status
        await prisma.order.update({
          where: { id: Number(orderId) },
          data: { paymentStatus: "PAID" },
        });

        // Update stock for each item
        for (const item of order.items) {
          await prisma.product.update({
            where: { id: item.productId },
            data: { stock: item.product.stock - item.quantity },
          });
        }

        // Clear user's cart
        await prisma.cartItem.deleteMany({
          where: { userId: order.userId },
        });

        console.log("Order updated to PAID, stock updated, cart cleared");
      }
    } catch (err) {
      console.error("Error processing payment webhook:", err);
    }
  }

  res.json({ received: true });
});

app.use(express.json({ limit: "10mb" })); // Limit JSON payload size



// Rate limiting
app.use("/api/auth", authRateLimiter);
app.use("/api/", apiRateLimiter);

app.use("/api/db", dbRoutes);
app.use("/ping",authRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/categories",categoryRoutes);
app.use('/api/products',productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/users", userRoutes);
export default app;