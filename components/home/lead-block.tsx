"use client";

import { useState } from "react";

export function LeadBlock() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    const body = encodeURIComponent(
      `Hello Ziad,\n\nI’d like more information before purchasing.\n\nMy work email: ${trimmed}\n\n`,
    );
    window.location.href = `mailto:larbiziadalaoui@gmail.com?subject=${encodeURIComponent("Pre-sales — Ziad UI")}&body=${body}`;
    setDone(true);
  }

  return (
    <section className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-[#12161F] to-[#0B0E14] p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Procurement or architecture questions?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              Leave your work email — I’ll open a thread with your address pre-filled. No third-party
              CRM; just a direct email.
            </p>
            <p className="mt-4 text-xs text-white/40">
              Typical response: 1–2 business days · CET-friendly hours
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0"
          >
            <label htmlFor="lead-email" className="sr-only">
              Work email
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={done}
              className="min-h-11 flex-1 rounded-lg border border-white/[0.12] bg-[#0B0E14] px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none ring-indigo-500/0 transition focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={done}
              className="min-h-11 shrink-0 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-default disabled:bg-indigo-500/50"
            >
              {done ? "Opening mail…" : "Email the team"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
