import express from "express";
import { create, getAll, getOne, update, remove } from "../controllers/product.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/role.middleware.js";
import upload from "../middleware/upload.middleware.js";
const router = express.Router();

router.get("/", getAll);
router.get("/:id", getOne);
router.post(
  "/",
  verifyToken,
  isAdmin,
  upload.array("images", 5),
  create
);
router.put("/:id", verifyToken, isAdmin, update);
router.delete("/:id", verifyToken, isAdmin, remove);

export default router;
