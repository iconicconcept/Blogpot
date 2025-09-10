import cloudinary from "../lib/cloudinary.js";
import { redis } from "../lib/redis.js";
import Blog from "../models/blog.model.js";
import User from "../models/user.model.js";

// Get admin stats: total users, total blogs, approved blogs, pending blogs
export const getAdminStats = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const totalUsers = await User.countDocuments();
    const totalBlogs = await Blog.countDocuments();
    const approvedBlogs = await Blog.countDocuments({ isApproved: true });
    const pendingBlogs = await Blog.countDocuments({ isApproved: false });

    res.status(200).json({
      users: totalUsers,
      blogs: {
        total: totalBlogs,
        approved: approvedBlogs,
        pending: pendingBlogs,
      },
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all users (admin only)
export const getAllUsers = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const users = await User.find().select("-password").sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all blogs that are not yet approved
export const getPendingBlogs = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const pendingBlogs = await Blog.find({ isApproved: false }).sort({
      createdAt: -1,
    });

    res.status(200).json(pendingBlogs);
  } catch (error) {
    console.error("Error fetching pending blogs:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


// Delete unwanted user account by ID
export const deleteUser = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


// Get all approved blogs
export const approveBlog = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    blog.isApproved = true;
    blog.approvedAt = new Date();
    const updatedBlog = await blog.save();

    // Update Redis cache of approved blogs
    await updateApprovedBlogCache();

    res.status(200).json({ message: "Blog approved", blog: updatedBlog });
  } catch (error) {
    console.error("Error approving blog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


// Get all decline blogs
export const declineBlog = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    blog.isApproved = false;
    blog.approvedAt = null;
    const updatedBlog = await blog.save();

    await updateApprovedBlogCache();

    res.status(200).json({ message: "Blog declined", blog: updatedBlog });
  } catch (error) {
    console.error("Error declining blog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete blog by ID
export const deleteBlog = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found!" });
    }

    // delete image from Cloudinary if exists
    if (blog.image) {
      const publicId = blog.image.split("/").pop().split(".")[0];
      try {
        await cloudinary.uploader.destroy(`products/${publicId}`);
      } catch (error) {
        console.error("Error deleting image from cloudinary");
      }
    }

    await Blog.findByIdAndDelete(req.params.id);

    await updateApprovedBlogCache();

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.log("Error deleting Blog", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

async function updateApprovedBlogCache() {
  try {
    const approvedBlogs = await Blog.find({ isApproved: true }).lean();
    await redis.set("approved_blogs", JSON.stringify(approvedBlogs));
  } catch (error) {
    console.log("Error in update cache function", error);
  }
}
