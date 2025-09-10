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

// GET a single post by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const post = posts.find((p) => p.id === Number(params.id));
  if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });
  return NextResponse.json(post);
}

// PUT: Edit a post (only by owner)
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const postIndex = posts.findIndex((p) => p.id === Number(params.id));

  if (postIndex === -1) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const existingPost = posts[postIndex];

  // check ownership
  if (existingPost.authorId !== body.authorId) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  posts[postIndex] = {
    ...existingPost,
    title: body.title || existingPost.title,
    content: body.content || existingPost.content,
    updatedAt: new Date().toISOString(),
    status: "pending", // re-approval needed after edit
  };

  return NextResponse.json(posts[postIndex]);
}

// DELETE: Delete a post (only by owner)
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const postIndex = posts.findIndex((p) => p.id === Number(params.id));

  if (postIndex === -1) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const existingPost = posts[postIndex];

  if (existingPost.authorId !== body.authorId) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  posts.splice(postIndex, 1);
  return NextResponse.json({ message: "Post deleted successfully" });
}
