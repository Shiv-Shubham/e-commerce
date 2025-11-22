import express from 'express';
import { create, getAll, remove, update } from '../controllers/category.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import { isAdmin } from '../middleware/role.middleware.js';
const router = express.Router();

router.get('/',getAll);
router.post('/',verifyToken ,isAdmin,create);
router.put('/',verifyToken ,isAdmin,update);
router.delete('/',verifyToken ,isAdmin,remove);

export default router;