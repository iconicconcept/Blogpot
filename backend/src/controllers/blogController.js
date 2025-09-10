import cloudinary from "../lib/cloudinary.js";
import { redis } from "../lib/redis.js";
import Blog from "../models/blog.model.js";

//get all product (admin/owner only!)
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 }); //find all products and make the latest created top before others
    res.json({ blogs });
    console.log("Blog fetched successfully!");
  } catch (error) {
    console.log("Error fetching Blog", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// get approved blogs
export const getApprovedBlogs = async (req, res) => {
  try {
    let cachedBlogs = await redis.get("approved_blogs");
    if (cachedBlogs) {
      return res.json(JSON.parse(cachedBlogs));
    }

    //if not in redis, fetch from mongodb
    const approvedBlogs = await Blog.find({ isApproved: true })
      .sort({ createdAt: -1 })
      .lean();

    if (!approvedBlogs) {
      res.status(404).json({ message: "No approved Blog found" });
    }

    // store in redis for future quick access
    await redis.set("approved_blogs", JSON.stringify(approvedBlogs));

    res.json(approvedBlogs);
  } catch {
    console.log("Error fetching featured Blogs", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//get products by category
export const getBlogByCategory = async (req, res) => {
  const { category } = req.params;
  try {
    const cacheKey = `blogs:category:${category}`;

    let cachedBlogs = await redis.get(cacheKey);
    if (cachedBlogs) {
      return res.json(JSON.parse(cachedBlogs));
    }

    const blogs = await Blog.find({ category, isApproved: true })
      .sort({ createdAt: -1 })
      .lean();

    await redis.set(cacheKey, JSON.stringify(blogs));

    res.status(200).json({ blogs });
  } catch (error) {
    console.log("Error fetching category blogs", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//add product by user
export const addBlog = async (req, res) => {
  try {
    const { blogTitle, subTitle, description, image, category } = req.body;

    let cloudinaryResponse = null;

    if (image) {
      // await cloudinary.uploader.upload({ folder: "products" });
      cloudinaryResponse = await cloudinary.uploader.upload(image, {
        folder: "blogs",
      });
    }

    const blog = await Blog.create({
      blogTitle,
      description,
      subTitle,
      image: cloudinaryResponse?.secure_url
        ? cloudinaryResponse.secure_url
        : "",
      category,
    });

    res.status(201).json(blog);
  } catch (error) {
    console.log("Error adding blogs", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get single blog (for readers)
export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Check Redis cache first
    const cachedBlog = await redis.get(`blog:${id}`);
    if (cachedBlog) {
      // increment views asynchronously without blocking response
      Blog.findByIdAndUpdate(id, { $inc: { views: 1 } }).exec();
      return res.json(JSON.parse(cachedBlog));
    }

    // 2. Fetch from MongoDB
    const blog = await Blog.findOne({ _id: id, isApproved: true });
    if (!blog) {
      return res
        .status(404)
        .json({ message: "Blog not found or not approved" });
    }

    // 3. Increment views
    blog.views += 1;
    await blog.save();

    // 4. Cache in Redis
    await redis.set(`blog:${id}`, JSON.stringify(blog), "EX", 3600); // 1hr cache

    res.status(200).json(blog);
  } catch (error) {
    console.error("Error fetching single blog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Search blogs by title, category, subtitle, or description
export const searchBlogs = async (req, res) => {
  try {
    const { query } = req.query; // e.g. ?query=react

    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const blogs = await Blog.find({
      isApproved: true, // only approved blogs
      $or: [
        { blogTitle: { $regex: query, $options: "i" } },
        { subTitle: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    console.error("Error searching blogs:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


//GET /blogs/search?query=technology
