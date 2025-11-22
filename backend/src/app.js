import express from 'express';
import cors from 'cors';
import Stripe from "stripe";
import {ENV} from "./config/env.js";
import authRoutes from './routes/routes.js';
import dbRoutes from "./routes/db.routes.js";
import categoryRoutes from './routes/category.routes.js';
import productRoutes from './routes/product.routes.js';
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
app.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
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

    prisma.order.update({
      where: { id: Number(orderId) },
      data: { status: "PAID" },
    })
      .then(() => console.log("Order updated to PAID"))
      .catch((err) => console.log(err));
  }

  res.json({ received: true });
});
app.use(cors({
  origin: "http://localhost:5173", // allow your frontend dev server
  credentials: true,               // allow cookies/auth headers
}));

app.use(express.json());

app.use("/api/db", dbRoutes);
app.use("/ping",authRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/categories",categoryRoutes);
app.use('/api/products',productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
export default app;