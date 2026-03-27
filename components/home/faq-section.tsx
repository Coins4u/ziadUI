const faqs = [
  {
    q: "Can we use components in client-facing production apps?",
    a: "Yes. A paid commercial license covers deployment in your products for the scope defined at purchase (typically per team or per product line). Redistribution as a standalone UI product is not allowed — see the licensing page for detail.",
  },
  {
    q: "Do you offer updates after purchase?",
    a: "Packages follow semver. Minor and patch updates are included for the support window attached to your tier. Major version upgrades may require a renewal or upgrade path — ask us when you are scoping Vault or enterprise use.",
  },
  {
    q: "What if our stack is not 100% Next.js 15 yet?",
    a: "The kits are optimized for the App Router and Tailwind v4. Many primitives work in other React setups, but we document and test against the stack listed in Technical specs. Email us with your setup before buying if you need a compatibility check.",
  },
  {
    q: "How fast do you respond to support?",
    a: "I usually reply within one to two business days. Email me at larbiziadalaoui@gmail.com and include your product tier and any screenshots/logs.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Questions from buyers
          </h2>
          <p className="mt-3 text-white/50">
            Addressing common objections up front saves your team a procurement round-trip.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-white/[0.08] bg-[#12161F] px-5 py-1 open:pb-4 open:pt-2"
            >
              <summary className="cursor-pointer list-none py-4 font-medium text-white marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {item.q}
                  <span className="shrink-0 text-indigo-400 transition group-open:rotate-180">▼</span>
                </span>
              </summary>
              <p className="border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-white/55">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
