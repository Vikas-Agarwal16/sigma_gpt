import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  sendUserChatMessage,
} from "../controllers/userChatController.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  sendUserChatMessage
);

export default router;