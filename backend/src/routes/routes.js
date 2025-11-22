import express from 'express';
import {register,login} from '../controllers/auth.controller.js';
import {verifyToken} from '../middleware/auth.middleware.js';
import {validate, schemas} from '../middleware/validation.middleware.js';
import prisma from '../config/db.js';

const router = express.Router();

router.get("/",(req,res)=>{
    res.status(200).json({message : "Pong", status :"OK"});
});

router.post("/register", validate(schemas.register), register);
router.post("/login", validate(schemas.login), login);
router.get("/me", verifyToken, async (req, res) => {
  try {
    // Fetch full user data from database
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User verified", user });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message });
  }
});
export default router;