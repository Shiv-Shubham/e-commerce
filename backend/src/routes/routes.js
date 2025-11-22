import express from 'express';
import {register,login} from '../controllers/auth.controller.js';
import {verifyToken} from '../middleware/auth.middleware.js';
const router = express.Router();

router.get("/",(req,res)=>{
    res.status(200).json({message : "Pong", status :"OK"});
});

router.post("/register",register);
router.post("/login",login);
router.get("/me", verifyToken, (req, res) => {
  res.json({ message: "User verified", user: req.user });
});
export default router;