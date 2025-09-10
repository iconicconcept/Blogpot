import { NextResponse } from "next/server";

interface BlogPost {
  id: number;
  title: string;
  content: string;
  authorId: string; // linked to user
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt?: string;
}

const posts: BlogPost[] = [];

// GET: Fetch all approved posts (for public display)
export async function GET() {
  const approvedPosts = posts.filter((p) => p.status === "approved");
  return NextResponse.json(approvedPosts);
}

// POST: Create a new post (default = pending for admin review)
export async function POST(req: Request) {
  const body = await req.json();

  const newPost: BlogPost = {
    id: posts.length + 1,
    title: body.title,
    content: body.content,
    authorId: body.authorId, // this comes from logged-in user
    status: "pending", // must be approved by admin first
    createdAt: new Date().toISOString(),
  };

  posts.push(newPost);

  return NextResponse.json(newPost, { status: 201 });
}
