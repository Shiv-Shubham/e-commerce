import express from "express";
import { create, getAll, getOne, update, remove } from "../controllers/product.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/role.middleware.js";
import upload from "../middleware/upload.middleware.js";
import { validate, schemas } from "../middleware/validation.middleware.js";
import { validateFileUpload } from "../middleware/fileValidation.middleware.js";
const router = express.Router();

router.get("/", getAll);
router.get("/:id", validate(schemas.idParam, "params"), getOne);
router.post(
  "/",
  verifyToken,
  isAdmin,
  upload.array("images", 5),
  validateFileUpload,
  validate(schemas.product),
  create
);
router.put(
  "/:id",
  verifyToken,
  isAdmin,
  upload.array("images", 5),
  validateFileUpload,
  validate(schemas.idParam, "params"),
  validate(schemas.productUpdate),
  update
);
router.delete("/:id", verifyToken, isAdmin, validate(schemas.idParam, "params"), remove);

export default router;
