import express from "express";
import { getAll, getOne, create, update, remove } from "../controllers/user.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/role.middleware.js";
import { validate, schemas } from "../middleware/validation.middleware.js";

const router = express.Router();

// All routes require admin authentication
router.use(verifyToken);
router.use(isAdmin);

router.get("/", getAll);
router.get("/:id", validate(schemas.idParam, "params"), getOne);
router.post("/", validate(schemas.user), create);
router.put("/:id", validate(schemas.idParam, "params"), validate(schemas.userUpdate), update);
router.delete("/:id", validate(schemas.idParam, "params"), remove);

export default router;

