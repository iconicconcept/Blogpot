import express from "express";
import {
  getPendingBlogs,
  approveBlog,
  declineBlog,
  deleteBlog,
  getAdminStats,
  getAllUsers,
  deleteUser
} from "../controllers/adminController.js";
import { adminRoute, protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard/stats", protectRoute, adminRoute, getAdminStats);
router.get("/users", protectRoute, adminRoute, getAllUsers);
router.delete("/users/:id", protectRoute, adminRoute, deleteUser);
router.get("/pending", protectRoute, adminRoute, getPendingBlogs);
router.put("/:id/approve", protectRoute, adminRoute, approveBlog);
router.put("/:id/decline", protectRoute, adminRoute, declineBlog);
router.delete("/:id", protectRoute, adminRoute, deleteBlog);

export default router;
