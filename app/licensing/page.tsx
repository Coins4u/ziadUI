import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Commercial License — Ziad UI Labs",
  description: "Commercial licensing terms for Ziad UI Labs component libraries.",
};

export default function LicensingPage() {
  return (
    <main className="flex-1">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
          ← Home
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">Commercial License</h1>
        <p className="mt-3 text-white/50">
          Summary of how Ziad UI Labs licenses its source code and design assets. This is a plain
          overview; your executed order or agreement prevails.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-white/60">
          <section>
            <h2 className="text-base font-semibold text-white">Grant</h2>
            <p className="mt-2">
              A paid license grants your organization the right to use, modify, and ship the
              purchased packages in commercial products, subject to the tier you bought and the
              number of seats or projects stated at checkout.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">Redistribution</h2>
            <p className="mt-2">
              You may not redistribute the source or components as a standalone library, template
              marketplace item, or competing UI kit. Use inside your applications and internal
              tooling is expected.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">Updates</h2>
            <p className="mt-2">
              Update entitlements (minor/patch or major) depend on the package tier and the support
              window active at purchase. Contact{" "}
              <a
                href="mailto:larbiziadalaoui@gmail.com"
                className="text-indigo-400 hover:text-indigo-300"
              >
                larbiziadalaoui@gmail.com
              </a>{" "}
              for renewal options.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">Refunds</h2>
            <p className="mt-2">
              Due to the digital nature of source code, licenses are non-refundable once GitHub or
              ZIP access is granted.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
