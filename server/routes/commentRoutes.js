import express from "express";
import {
  createComment,
  getCommentsByTicket,
} from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createComment);
router.get("/:ticketId", protect, getCommentsByTicket);

export default router;
