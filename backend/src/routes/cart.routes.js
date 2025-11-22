import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { addItem, getUserCart, removeItem, clearUserCart } from "../controllers/cart.controller.js";

const router = express.Router();

router.use(verifyToken);
router.get("/", getUserCart);
router.post("/", addItem);
router.delete("/:productId", removeItem);
router.delete("/", clearUserCart);

export default router;
