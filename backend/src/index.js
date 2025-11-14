import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { authRouter } from "./auth/auth.js";
import { aiRouter } from "./Ai/main.js";
import { connectDB } from "./db/db.js";

const app = express();

dotenv.config();
app.use(express.json());