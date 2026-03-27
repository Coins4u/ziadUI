import Link from "next/link";
import { CodeMeshBg } from "@/components/code-mesh-bg";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { LeadBlock } from "@/components/home/lead-block";
import { MetricsRow } from "@/components/home/metrics-row";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhyUs } from "@/components/home/why-us";
import { LiveTerminal } from "@/components/live-terminal";
import { PRODUCTS } from "@/lib/products";

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <CodeMeshBg className="pointer-events-none absolute -right-24 top-0 w-[min(100%,720px)] opacity-90 md:right-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr,1.05fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                <span className="size-1.5 rounded-full bg-indigo-400 shadow-[0_0_12px_#6366F1]" />
                Trusted by product teams
              </p>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Production-Ready UI Components for Modern SaaS.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/55">
                Ship faster with audited React primitives, Tailwind v4 tokens, and patterns tested
                in real billing, admin, and storefront flows.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#products"
                  className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
                >
                  Browse packages
                </Link>
                <Link
                  href="/licensing"
                  className="inline-flex items-center justify-center rounded-lg border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/[0.2] hover:text-white"
                >
                  License terms
                </Link>
              </div>
            </div>
            <LiveTerminal />
          </div>
        </div>
      </section>

      <TrustStrip />
      <MetricsRow />

      <section id="products" className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              The 8-tier library line-up
            </h2>
            <p className="mt-3 text-white/50">
              Scale from a lean starter kit to the full vault. Each package is versioned,
              documented, and licensed for commercial use.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => (
              <li
                key={p.slug}
                className="relative flex flex-col rounded-xl border border-white/[0.08] bg-[#12161F] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
              >
                {p.popular && (
                  <span className="absolute -top-2.5 left-4 rounded-md bg-indigo-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow-md shadow-indigo-500/40">
                    Most popular
                  </span>
                )}
                <Link href={`/products/${p.slug}`} className="group block flex-1">
                  <h3 className="text-base font-semibold text-white group-hover:text-indigo-300">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/45">{p.tagline}</p>
                  <p className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white">
                    {formatPrice(p.priceEur)}
                  </p>
                </Link>
                <div className="mt-5 flex flex-col gap-2 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center">
                  <Link
                    href={`/docs/${p.slug}`}
                    className="text-center text-sm font-medium text-indigo-400 transition hover:text-indigo-300 sm:flex-1"
                  >
                    View Documentation
                  </Link>
                  <Link
                    href={`/products/${p.slug}`}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
                  >
                    Get your payment link
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyUs />
      <HowItWorks />

      <section id="specs" className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical specs
          </h2>
          <p className="mt-3 max-w-2xl text-white/50">
            Built like internal design infrastructure — not demo widgets. Compatibility is part of
            the contract.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Framework", v: "Next.js 15 (App Router)" },
              { k: "Styling", v: "Tailwind CSS v4" },
              { k: "Language", v: "TypeScript (strict-friendly)" },
            ].map((item) => (
              <li
                key={item.k}
                className="rounded-xl border border-white/[0.08] bg-[#12161F] px-5 py-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  {item.k}
                </p>
                <p className="mt-2 font-mono text-sm text-indigo-300">{item.v}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl border border-dashed border-white/[0.1] bg-white/[0.02] p-6">
            <p className="font-mono text-sm text-white/60">
              <span className="text-indigo-400">import</span> {"{ Button }"}{" "}
              <span className="text-indigo-400">from</span>{" "}
              <span className="text-emerald-400/90">&apos;@ziad/ui&apos;</span>
            </p>
            <p className="mt-3 text-sm text-white/45">
              Tree-shakeable exports, accessible primitives, and copy-paste examples aligned with
              your stack.
            </p>
          </div>
        </div>
      </section>

      <FaqSection />
      <LeadBlock />

      <section id="about" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                About the Lab
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-white/55">
                <p>
                  I’m Ziad — an independent developer focused on high-performance frontend
                  architecture and production-ready UI systems.
                </p>
                <p>
                  My goal is to bridge the gap between design and deployment — so you spend less time
                  rebuilding UI and more time shipping what matters.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#12161F] p-6">
              <div className="aspect-[16/10] overflow-hidden rounded-lg border border-white/[0.06] bg-[#0B0E14]">
                <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
                  <defs>
                    <linearGradient id="ab" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <rect width="320" height="200" fill="url(#ab)" />
                  <g stroke="#6366F1" strokeWidth="0.75" opacity="0.35">
                    <rect x="24" y="28" width="120" height="72" rx="6" fill="none" />
                    <rect x="160" y="28" width="136" height="36" rx="6" fill="none" />
                    <rect x="160" y="76" width="136" height="24" rx="4" fill="none" />
                    <path d="M40 100h88M40 112h64M40 124h72" strokeOpacity="0.2" />
                  </g>
                  <text
                    x="32"
                    y="56"
                    fill="rgba(255,255,255,0.25)"
                    fontFamily="monospace"
                    fontSize="10"
                  >
                    layout.tsx
                  </text>
                </svg>
              </div>
              <p className="mt-4 text-sm text-white/45">
                Abstract UI scaffolding — no stock photography, just the patterns your engineers
                recognize.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
