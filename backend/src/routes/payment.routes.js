import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { createCheckoutSession } from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/create-checkout-session", verifyToken, createCheckoutSession);

export default router;
