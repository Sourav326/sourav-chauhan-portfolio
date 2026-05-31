"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems, profile } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--background)_86%,transparent)] backdrop-blur-xl">
      <nav className="container flex min-h-16 items-center justify-between gap-4">
        <a className="focus-ring flex items-center gap-3 rounded-md" href="#home">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--primary)] text-sm font-black text-white">
            SC
          </span>
          <span className="hidden font-black sm:block">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              className="focus-ring rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] transition hover:bg-[var(--card)] hover:text-[var(--foreground)]"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-[var(--line)] bg-[var(--background)] lg:hidden">
          <div className="container grid gap-1 py-4">
            {navItems.map((item) => (
              <a
                className="focus-ring rounded-md px-3 py-3 font-semibold text-[var(--muted)] hover:bg-[var(--card)] hover:text-[var(--foreground)]"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
