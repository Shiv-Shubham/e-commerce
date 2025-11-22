import express from 'express';
import { create, getAll, remove, update } from '../controllers/category.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import { isAdmin } from '../middleware/role.middleware.js';
import { validate, schemas } from '../middleware/validation.middleware.js';

const router = express.Router();

router.get('/',getAll);
router.post('/',verifyToken ,isAdmin, validate(schemas.category), create);
router.put('/:id',verifyToken ,isAdmin, validate(schemas.idParam, "params"), validate(schemas.category), update);
router.delete('/:id',verifyToken ,isAdmin, validate(schemas.idParam, "params"), remove);

export default router;