import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — Ziad UI Labs",
  description:
    "Ziad UI Labs builds premium React and Tailwind CSS component libraries for modern SaaS teams.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
          ← Home
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">About Us</h1>
        <p className="mt-3 text-sm text-white/45">Last updated: March 22, 2026</p>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-white/60">
          <p>
            <strong className="text-white/85">Ziad UI Labs</strong> is my solo studio. I build
            production-grade <strong className="text-white/85">React</strong> components and{" "}
            <strong className="text-white/85">Tailwind CSS</strong> systems for SaaS, internal tools,
            and e-commerce teams that care about performance, accessibility, and maintainability.
          </p>
          <p>
            The libraries are sold as <strong className="text-white/85">commercial licenses</strong>:
            you receive source access (for example via private GitHub or ZIP delivery, depending on
            your tier) so you can integrate, theme, and extend components inside your own product —
            not resell them as a competing UI kit.
          </p>
          <p>
            I focus on the gap between design and deployment: predictable tokens, TypeScript-first
            APIs, and patterns that match real billing, admin, and storefront flows. I keep
            compatibility targets clear (like Next.js App Router and Tailwind v4) so you can decide
            confidently before you buy.
          </p>
          <p>
            Questions about a package or licensing scope? Email me at{" "}
            <a
              href="mailto:larbiziadalaoui@gmail.com"
              className="text-indigo-400 hover:text-indigo-300"
            >
              larbiziadalaoui@gmail.com
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
