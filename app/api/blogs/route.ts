import { NextResponse } from "next/server";
import { createBlog, getAllBlogs, getPublishedBlogs, validateBlogInput } from "@/lib/blogs";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const admin = url.searchParams.get("admin") === "1";
  const authenticated = await isAuthenticated();
  const posts = admin && authenticated ? await getAllBlogs() : await getPublishedBlogs();

  return NextResponse.json({ posts, authenticated });
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as
    | {
        title?: string;
        excerpt?: string;
        content?: string;
        tags?: string[];
        published?: boolean;
      }
    | null;

  const errors = validateBlogInput(body ?? {});
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const post = await createBlog({
    title: body?.title ?? "",
    excerpt: body?.excerpt ?? "",
    content: body?.content ?? "",
    tags: Array.isArray(body?.tags) ? body.tags : [],
    published: Boolean(body?.published)
  });

  return NextResponse.json({ post }, { status: 201 });
}
