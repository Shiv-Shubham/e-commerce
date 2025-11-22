import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/role.middleware.js";
import { create, getMyOrders, getAll } from "../controllers/order.controller.js";

const router = express.Router();

router.use(verifyToken);
router.post("/", create);
router.get("/my", getMyOrders);
router.get("/", isAdmin, getAll); // only admin can see all orders

export default router;
