import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getUserThreads,
  getUserThreadById,
  deleteUserThread,
} from "../controllers/userThreadController.js";

const router = express.Router();


// GET ALL LOGGED-IN USER'S THREADS

router.get(
  "/",
  authMiddleware,
  getUserThreads
);


// GET ONE LOGGED-IN USER'S THREAD

router.get(
  "/:threadId",
  authMiddleware,
  getUserThreadById
);


// DELETE ONE LOGGED-IN USER'S THREAD

router.delete(
  "/:threadId",
  authMiddleware,
  deleteUserThread
);


export default router;