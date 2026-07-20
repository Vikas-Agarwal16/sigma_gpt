import express from "express";

import {
  sendGuestMessage,
} from "../controllers/guestChatController.js";

const router = express.Router();

router.post(
  "/",
  sendGuestMessage
);

export default router;