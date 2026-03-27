const segments = [
  "B2B SaaS",
  "Fintech",
  "E-commerce",
  "Analytics",
  "Agencies",
  "Internal tools",
];

export function TrustStrip() {
  return (
    <section className="border-b border-white/[0.06] bg-[#080A0F]/80 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
          Built for the same surfaces you ship every sprint
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {segments.map((label) => (
            <span
              key={label}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/55"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
