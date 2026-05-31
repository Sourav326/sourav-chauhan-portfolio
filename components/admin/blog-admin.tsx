"use client";

import { FormEvent, useEffect, useState } from "react";
import { LockKeyhole, LogOut, PenLine, Send } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";

type FormErrors = Record<string, string>;

export function BlogAdmin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    void loadPosts();
  }, []);

  async function loadPosts() {
    const response = await fetch("/api/blogs?admin=1", { cache: "no-store" });
    const data = (await response.json()) as { posts: BlogPost[]; authenticated: boolean };
    setAuthenticated(data.authenticated);
    setPosts(data.posts);
  }

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });

    if (!response.ok) {
      setMessage("Invalid password.");
      return;
    }

    setPassword("");
    await loadPosts();
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setPosts(posts.filter((post) => post.published));
  }

  async function createPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: String(form.get("title") ?? ""),
        excerpt: String(form.get("excerpt") ?? ""),
        content: String(form.get("content") ?? ""),
        tags: String(form.get("tags") ?? "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        published: form.get("published") === "on"
      })
    });

    const data = (await response.json()) as { errors?: FormErrors; post?: BlogPost; error?: string };

    if (!response.ok) {
      setErrors(data.errors ?? {});
      setMessage(data.error ?? "Please fix the highlighted fields.");
      return;
    }

    event.currentTarget.reset();
    setMessage("Blog post saved successfully.");
    await loadPosts();
  }

  if (!authenticated) {
    return (
      <div className="surface mx-auto max-w-md rounded-lg p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-[var(--primary-strong)]">
            <LockKeyhole size={21} />
          </span>
          <div>
            <h1 className="text-2xl font-black">Blog Admin Login</h1>
            <p className="text-sm font-semibold text-[var(--muted)]">Use your portfolio admin password.</p>
          </div>
        </div>
        <form className="grid gap-4" onSubmit={login}>
          <label className="grid gap-2">
            <span className="text-sm font-bold">Password</span>
            <input
              className="focus-ring rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter admin password"
              type="password"
              value={password}
            />
          </label>
          <button className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-black text-white" type="submit">
            <LockKeyhole size={17} />
            Login
          </button>
          {message ? <p className="text-sm font-bold text-red-500">{message}</p> : null}
        </form>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form className="surface rounded-lg p-6" onSubmit={createPost}>
        <div className="mb-6 flex items-center gap-3">
          <PenLine className="text-[var(--primary-strong)]" size={24} />
          <h1 className="text-2xl font-black">Write A Blog Post</h1>
        </div>
        <div className="grid gap-4">
          <FieldError error={errors.title}>
            <input className="focus-ring w-full rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3" name="title" placeholder="Blog title" />
          </FieldError>
          <FieldError error={errors.excerpt}>
            <textarea className="focus-ring min-h-24 w-full rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3" name="excerpt" placeholder="Short excerpt for the portfolio blog card" />
          </FieldError>
          <FieldError error={errors.content}>
            <textarea className="focus-ring min-h-72 w-full rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3" name="content" placeholder="Write your article content. Separate paragraphs with blank lines." />
          </FieldError>
          <input className="focus-ring rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3" name="tags" placeholder="Tags, comma separated: Laravel, AWS, Next.js" />
          <label className="flex items-center gap-3 rounded-md border border-[var(--line)] p-4 font-bold">
            <input className="h-4 w-4 accent-[var(--primary)]" defaultChecked name="published" type="checkbox" />
            Publish immediately
          </label>
          <button className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-black text-white" type="submit">
            <Send size={17} />
            Save Blog
          </button>
          {message ? <p className="text-sm font-bold text-[var(--primary-strong)]">{message}</p> : null}
        </div>
      </form>

      <aside className="surface rounded-lg p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-xl font-black">Posts</h2>
          <button className="focus-ring inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-2 text-sm font-black" onClick={logout} type="button">
            <LogOut size={16} />
            Logout
          </button>
        </div>
        <div className="grid gap-3">
          {posts.map((post) => (
            <article className="rounded-md border border-[var(--line)] p-4" key={post.id}>
              <p className="text-sm font-black">{post.title}</p>
              <p className="mt-1 text-xs font-bold text-[var(--muted)]">
                {post.published ? "Published" : "Draft"} · {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>
      </aside>
    </div>
  );
}

function FieldError({ children, error }: { children: React.ReactNode; error?: string }) {
  return (
    <label className="grid gap-2">
      {children}
      {error ? <span className="text-xs font-semibold text-red-500">{error}</span> : null}
    </label>
  );
}
