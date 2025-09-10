import { NextResponse } from "next/server";

interface BlogPost {
  id: number;
  title: string;
  content: string;
  authorId: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt?: string;
}

const posts: BlogPost[] = [];

// PATCH: Approve or reject a post (admin only)
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json(); // { status: "approved" | "rejected" }

  const postIndex = posts.findIndex((p) => p.id === Number(params.id));
  if (postIndex === -1) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  posts[postIndex].status = body.status;
  posts[postIndex].updatedAt = new Date().toISOString();

  return NextResponse.json(posts[postIndex]);
}
