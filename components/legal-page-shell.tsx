import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPageShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="flex-1">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
          ← Home
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">{title}</h1>
        <p className="mt-3 text-sm text-white/45">Last updated: March 22, 2026</p>
        <p className="mt-4 text-white/50">{intro}</p>
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-white/60">{children}</div>
        <p className="mt-12 border-t border-white/[0.06] pt-8 text-xs text-white/40">
          This page is provided for transparency. It does not constitute legal advice. For binding
          terms, refer to your order confirmation, invoice, or executed agreement with Ziad UI
          Labs.
        </p>
      </article>
    </main>
  );
}
