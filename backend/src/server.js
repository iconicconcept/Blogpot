import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { CONNECTDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routers/authRoute.js";
import blogRoutes from "./routers/blogRoute.js";
import adminRoutes from "./routers/adminRoutes.js";
import commentRoutes from "./routers/commentRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6000;

const allowedOrigins = [
  "http://localhost:3000",
  "https://blogpot.vercel.app",
  "https://blogpot.netlify.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
    allowedHeaders: "Content-Type, Authorization",
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/comments", commentRoutes);
app.use("/ai", aiRoutes);

CONNECTDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server has started on Port: ${PORT}`);
  });
});
