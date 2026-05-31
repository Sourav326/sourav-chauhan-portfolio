import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogAdmin } from "@/components/admin/blog-admin";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog Admin"
};

export default function AdminPage() {
  return (
    <main className="min-h-screen py-10">
      <div className="container">
        <Link className="focus-ring mb-8 inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-sm font-black" href="/">
          <ArrowLeft size={16} />
          Back To Portfolio
        </Link>
        <BlogAdmin />
      </div>
    </main>
  );
}
