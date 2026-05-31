import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { getBlogBySlug, getPublishedBlogs } from "@/lib/blogs";

export const dynamic = "force-dynamic";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return { title: "Blog Post" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article"
    }
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) notFound();

  return (
    <main className="min-h-screen py-10">
      <article className="container max-w-3xl">
        <Link className="focus-ring mb-8 inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-sm font-black" href="/#blogs">
          <ArrowLeft size={16} />
          Back To Blogs
        </Link>

        <div className="surface rounded-lg p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-[var(--muted)]">
            <span className="inline-flex items-center gap-2">
              <Calendar size={16} />
              {new Date(post.createdAt).toLocaleDateString("en", {
                day: "numeric",
                month: "long",
                year: "numeric"
              })}
            </span>
            {post.tags.map((tag) => (
              <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-black" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">{post.excerpt}</p>

          <div className="mt-8 grid gap-5 border-t border-[var(--line)] pt-8">
            {post.content.split(/\n{2,}/).map((paragraph) => (
              <p className="text-lg leading-8 text-[var(--muted)]" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}

export async function generateStaticParams() {
  const posts = await getPublishedBlogs();
  return posts.map((post) => ({ slug: post.slug }));
}
