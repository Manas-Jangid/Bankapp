import { Router } from "express";
import { auth } from "./firebase.js";
import { protectRoute } from "../middleware/middleware.js";
import jwt from "jsonwebtoken";

export const authRouter = Router();

// Cookie configuration
const cookieConfig = {
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  httpOnly: false,
  sameSite: "none",
  secure: true,
  path: "/",
};

authRouter.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const userRecord = await auth.createUser({ email, password });
    const customID = userRecord.uid;

    // Set cookies
    res.cookie("email", email, cookieConfig);
    res.cookie("uid", customID, cookieConfig);

    const token = jwt.sign({ uid: customID, email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });