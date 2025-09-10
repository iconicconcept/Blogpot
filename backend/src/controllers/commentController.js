import Comment from "../models/comment.model.js";
import Blog from "../models/blog.model.js";

// Add a comment to a blog
export const addComment = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { text, parentComment } = req.body;

    // Ensure blog exists & is approved
    const blog = await Blog.findOne({ _id: blogId, isApproved: true });
    if (!blog) {
      return res
        .status(404)
        .json({ message: "Blog not found or not approved" });
    }

    const comment = await Comment.create({
      blog: blogId,
      user: req.user._id,
      text,
      parentComment: parentComment || null,
    });

    res.status(201).json(comment);
  } catch (error) {
    console.error("Error adding comment:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all comments for a blog
export const getCommentsByBlog = async (req, res) => {
  try {
    const { blogId } = req.params;

    const comments = await Comment.find({ blog: blogId })
      .populate("user", "name email") // show commenter info
      .populate("parentComment", "text") // show parent text if reply
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Like or Unlike a comment
export const toggleLikeComment = async (req, res) => {
  try {
    const { id } = req.params; // commentId
    const userId = req.user._id;

    const comment = await Comment.findById(id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.likes.includes(userId)) {
      // Unlike
      comment.likes.pull(userId);
    } else {
      // Like
      comment.likes.push(userId);
    }

    await comment.save();
    res.status(200).json(comment);
  } catch (error) {
    console.error("Error toggling comment like:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
