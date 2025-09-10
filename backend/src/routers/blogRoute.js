import express from "express";
import {
  getAllBlogs,
  getApprovedBlogs,
  getBlogByCategory,
  addBlog,
  getBlogById,
  searchBlogs,
} from "../controllers/blogController.js";
import { adminRoute, protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protectRoute, adminRoute, getAllBlogs);
router.get("/approved", getApprovedBlogs);
router.get("/category/:category", getBlogByCategory);
router.get("/:id", getBlogById);
router.post("/addBlog", protectRoute, addBlog);
router.get("/search", searchBlogs);

export default router;
