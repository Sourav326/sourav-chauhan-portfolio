"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const nextErrors: Errors = {};

    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email.";
    if (message.length < 10) nextErrors.message = "Message should be at least 10 characters.";

    setErrors(nextErrors);
    setSent(Object.keys(nextErrors).length === 0);
    if (Object.keys(nextErrors).length === 0) event.currentTarget.reset();
  }

  return (
    <form className="surface rounded-lg p-5 sm:p-6" noValidate onSubmit={onSubmit}>
      <div className="grid gap-4">
        <label className="grid gap-2">
          <span className="text-sm font-bold">Name</span>
          <input
            className="focus-ring rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3 text-sm"
            name="name"
            placeholder="Your name"
            type="text"
          />
          {errors.name ? <span className="text-xs font-semibold text-red-500">{errors.name}</span> : null}
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-bold">Email</span>
          <input
            className="focus-ring rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3 text-sm"
            name="email"
            placeholder="you@example.com"
            type="email"
          />
          {errors.email ? <span className="text-xs font-semibold text-red-500">{errors.email}</span> : null}
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-bold">Message</span>
          <textarea
            className="focus-ring min-h-36 resize-y rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3 text-sm"
            name="message"
            placeholder="Tell me about the role, product, or project."
          />
          {errors.message ? (
            <span className="text-xs font-semibold text-red-500">{errors.message}</span>
          ) : null}
        </label>

        <button
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-black text-white transition hover:bg-[var(--primary-strong)]"
          type="submit"
        >
          <Send size={17} />
          Send Message
        </button>

        {sent ? (
          <p className="rounded-md border border-[var(--line)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] px-4 py-3 text-sm font-semibold">
            Message validated successfully. Connect this form to your API route or email provider for production delivery.
          </p>
        ) : null}
      </div>
    </form>
  );
}
