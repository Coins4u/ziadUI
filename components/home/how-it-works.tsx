const steps = [
  {
    step: "01",
    title: "Pick your tier",
    body: "Match a package to your roadmap. Start small or bundle with Developer Vault for everything.",
  },
  {
    step: "02",
    title: "Get your payment link",
    body: "On the product page, enter your details. I’ll email you an itemized invoice and a secure payment link.",
  },
  {
    step: "03",
    title: "Get repository access",
    body: "GitHub invite or ZIP delivery — then plug components into your Next.js app and align tokens with Tailwind v4.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How buying works
          </h2>
          <p className="mt-3 text-white/50">
            Straightforward B2B flow — no dark patterns. You always know what you are licensing.
          </p>
        </div>
        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((s) => (
            <li
              key={s.step}
              className="relative rounded-xl border border-white/[0.08] bg-[#12161F] p-6 pt-8"
            >
              <span className="absolute left-6 top-0 -translate-y-1/2 rounded-md bg-indigo-500 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                {s.step}
              </span>
              <h3 className="font-semibold text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
