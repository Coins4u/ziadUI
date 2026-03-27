const metrics = [
  {
    value: "8",
    label: "Library tiers",
    hint: "From Starter to Developer Vault",
  },
  {
    value: "TS",
    label: "TypeScript-first",
    hint: "Typed components & token exports",
  },
  {
    value: "EU",
    label: "Based & invoiced",
    hint: "Clear B2B purchase records",
  },
  {
    value: "1:1",
    label: "Technical support",
    hint: "Direct email support",
  },
];

export function MetricsRow() {
  return (
    <section className="border-b border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/[0.08] bg-[#12161F] p-6 text-center lg:text-left"
            >
              <p className="font-mono text-3xl font-semibold tracking-tight text-indigo-400">
                {m.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{m.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/45">{m.hint}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
