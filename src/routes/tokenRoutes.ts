import express from "express";
import Token from "../models/Token";
import { sendNotificationController } from "../controllers/notification.controller";

const router = express.Router();

router.get("/tokens", async (req, res) => {
  try {
    const tokens = await Token.find();
    res.json(tokens);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/save-token", async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) return res.status(400).json({ message: "No token provided" });

    await Token.updateOne({ token }, { token }, { upsert: true });

    res.json({ message: "Token saved!" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
