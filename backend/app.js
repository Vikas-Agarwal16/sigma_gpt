import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import cors from "cors";

import chatRoutes from "./routes/chat.js";
import authRoutes from "./routes/authRoutes.js";
import userThreadRoutes from "./routes/userThreadRoutes.js";
import userChatRoutes from "./routes/userChatRoutes.js";
import guestChatRoutes from "./routes/guestChatRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user-threads", userThreadRoutes);
app.use("/api/user-chat", userChatRoutes);
app.use("/api/guest-chat", guestChatRoutes);

let isConnected = false;

export async function connectDB() {
    if (isConnected) return;

    await mongoose.connect(process.env.MONGODB_URI);

    isConnected = true;

    console.log("MongoDB Connected");
}

export default app;