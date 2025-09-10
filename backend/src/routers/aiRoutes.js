import express from "express";
import { generateBlogWithAI } from "../controllers/aiController.js";

const router = express.Router();

router.post("/generate-blog", generateBlogWithAI);

export default router;
