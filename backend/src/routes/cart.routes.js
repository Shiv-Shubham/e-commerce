import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { addItem, getUserCart, removeItem, clearUserCart } from "../controllers/cart.controller.js";
import { validate, schemas } from "../middleware/validation.middleware.js";

const router = express.Router();

router.use(verifyToken);
router.get("/", getUserCart);
router.post("/", validate(schemas.cart), addItem);
router.delete("/:id", validate(schemas.idParam, "params"), removeItem);
router.delete("/", clearUserCart);

export default router;
