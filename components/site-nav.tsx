"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";

const links = [
  { href: "/#products", label: "Products" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#specs", label: "Specs" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#about", label: "About" },
  { href: "/licensing", label: "Licensing" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0B0E14]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 shrink items-center gap-2 text-sm font-semibold tracking-tight text-white"
          onClick={close}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 ring-1 ring-indigo-500/30">
            <span className="font-mono text-xs text-indigo-400">A</span>
          </span>
          <span className="truncate">Ziad UI Labs</span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/#products"
            className="hidden rounded-lg border border-white/[0.1] px-3 py-2 text-sm text-white/80 transition-colors hover:border-white/[0.18] hover:text-white md:inline-flex"
          >
            View packages
          </Link>
          <Link
            href="/#products"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 md:px-4"
          >
            Get Started
          </Link>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-white/[0.1] text-white transition hover:border-white/[0.18] hover:bg-white/[0.04] md:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <button
          type="button"
          className="fixed inset-0 top-16 z-40 bg-black/60 md:hidden"
          aria-label="Close menu"
          onClick={close}
        />
      )}

      <div
        id={panelId}
        className={`fixed inset-x-0 top-16 z-50 border-b border-white/[0.06] bg-[#0B0E14]/98 shadow-[0_24px_48px_rgba(0,0,0,0.5)] backdrop-blur-md transition-[visibility,opacity,transform] duration-200 md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav className="mx-auto max-h-[min(100vh-4rem,calc(100dvh-4rem))] max-w-6xl overflow-y-auto px-4 py-6 sm:px-6" aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-white/80 transition hover:bg-white/[0.06] hover:text-white"
                  onClick={close}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.06] pt-6">
            <Link
              href="/#products"
              className="flex items-center justify-center rounded-lg border border-white/[0.12] py-3 text-sm font-medium text-white/90 transition hover:border-white/[0.2]"
              onClick={close}
            >
              View packages
            </Link>
            <Link
              href="/#products"
              className="flex items-center justify-center rounded-lg bg-indigo-500 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              onClick={close}
            >
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
