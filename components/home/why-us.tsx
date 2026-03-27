const items = [
  {
    title: "Designed for product velocity",
    body: "Layouts and components mirror how real SaaS teams structure apps — not generic marketing blocks.",
  },
  {
    title: "License you can explain to legal",
    body: "Commercial terms in plain language. Know what you can ship, redistribute, and extend before you buy.",
  },
  {
    title: "Accessible baseline",
    body: "Keyboard paths, focus states, and semantic patterns are part of the kit — not an afterthought add-on.",
  },
  {
    title: "Stack-aligned releases",
    body: "We track Next.js App Router, Tailwind v4, and TypeScript so upgrades stay predictable.",
  },
];

export function WhyUs() {
  return (
    <section className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Why teams buy from the Lab
          </h2>
          <p className="mt-3 text-white/50">
            A credible UI vendor should reduce risk — on accessibility, licensing, and long-term
            maintenance — not add it.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.title}
              className="flex gap-4 rounded-xl border border-white/[0.08] bg-[#12161F] p-6"
            >
              <span
                className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/25"
                aria-hidden
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
