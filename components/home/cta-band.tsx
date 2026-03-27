import Link from "next/link";

export function CtaBand() {
  return (
    <section className="border-b border-white/[0.06] bg-[#080A0F] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Ready to standardize your UI layer?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/50">
          Choose a tier, review the commercial license, and ship with components your engineers will
          actually reuse — maintained against the stack you are already adopting.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#products"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
          >
            View packages & pricing
          </Link>
          <Link
            href="/licensing"
            className="inline-flex items-center justify-center rounded-lg border border-white/[0.12] px-6 py-3 text-sm font-medium text-white/85 transition hover:border-white/[0.2] hover:text-white"
          >
            Read license summary
          </Link>
          <a
            href="mailto:larbiziadalaoui@gmail.com?subject=Ziad%20UI%20—%20quote%20request"
            className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
          >
            Request a written quote →
          </a>
        </div>
      </div>
    </section>
  );
}
