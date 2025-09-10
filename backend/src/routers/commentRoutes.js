import express from "express";
import {
  addComment,
  getCommentsByBlog,
  toggleLikeComment,
} from "../controllers/commentController.js";
import { protectRoute } from "../middleware/authMiddleware.js"; // auth middleware

const router = express.Router();

// Comments
router.post("/:blogId/comments", protectRoute, addComment);
router.get("/:blogId/comments", getCommentsByBlog);
router.put("/comments/:id/like", protectRoute, toggleLikeComment);

export default router;
