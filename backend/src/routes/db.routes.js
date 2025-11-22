import express from "express";
import prisma from "../config/db.js";

const router = express.Router();

router.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (error) {
    console.error("DB Test Error:", error);
    res.status(500).json({ error: "Database connection failed" });
  }
});

export default router;
