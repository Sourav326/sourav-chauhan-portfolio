import { promises as fs } from "node:fs";
import path from "node:path";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type BlogInput = {
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
};

const BLOG_FILE = path.join(process.cwd(), "content", "blog-posts.json");

async function ensureBlogFile() {
  await fs.mkdir(path.dirname(BLOG_FILE), { recursive: true });
  try {
    await fs.access(BLOG_FILE);
  } catch {
    await fs.writeFile(BLOG_FILE, "[]", "utf8");
  }
}

export async function getAllBlogs(): Promise<BlogPost[]> {
  await ensureBlogFile();
  const raw = await fs.readFile(BLOG_FILE, "utf8");
  const posts = JSON.parse(raw) as BlogPost[];

  return posts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedBlogs(limit?: number) {
  const posts = (await getAllBlogs()).filter((post) => post.published);
  return typeof limit === "number" ? posts.slice(0, limit) : posts;
}

export async function getBlogBySlug(slug: string) {
  const posts = await getAllBlogs();
  return posts.find((post) => post.slug === slug && post.published);
}

export async function createBlog(input: BlogInput) {
  await ensureBlogFile();
  const posts = await getAllBlogs();
  const now = new Date().toISOString();
  const baseSlug = slugify(input.title);
  const slug = uniqueSlug(baseSlug, posts);
  const post: BlogPost = {
    id: slug,
    slug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    tags: input.tags.map((tag) => tag.trim()).filter(Boolean),
    published: input.published,
    createdAt: now,
    updatedAt: now
  };

  await fs.writeFile(BLOG_FILE, JSON.stringify([post, ...posts], null, 2), "utf8");
  return post;
}

export function validateBlogInput(input: Partial<BlogInput>) {
  const errors: Record<string, string> = {};

  if (!input.title || input.title.trim().length < 4) {
    errors.title = "Title should be at least 4 characters.";
  }

  if (!input.excerpt || input.excerpt.trim().length < 20) {
    errors.excerpt = "Excerpt should be at least 20 characters.";
  }

  if (!input.content || input.content.trim().length < 80) {
    errors.content = "Content should be at least 80 characters.";
  }

  return errors;
}

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "") || `post-${Date.now()}`
  );
}

function uniqueSlug(baseSlug: string, posts: BlogPost[]) {
  const existing = new Set(posts.map((post) => post.slug));
  if (!existing.has(baseSlug)) return baseSlug;

  let index = 2;
  while (existing.has(`${baseSlug}-${index}`)) {
    index += 1;
  }

  return `${baseSlug}-${index}`;
}
