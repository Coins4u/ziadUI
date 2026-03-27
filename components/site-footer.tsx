import Link from "next/link";

const legalLinks = [
  { href: "/about", label: "About Us" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refunds", label: "Refund Policy" },
  { href: "/dmca", label: "DMCA / Ownership" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#080A0F]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-semibold text-white">Ziad UI Labs</p>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              Premium React and Tailwind kits, built and supported by Ziad.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Legal</p>
            <ul className="mt-3 flex flex-col gap-2">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 transition hover:text-indigo-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/licensing"
                  className="text-sm text-white/60 transition hover:text-indigo-300"
                >
                  Commercial License
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Licensing note
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              Digital source licenses are non-refundable once GitHub or ZIP access is granted. See{" "}
              <Link href="/refunds" className="text-indigo-400 hover:text-indigo-300">
                Refund Policy
              </Link>
              .
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Support</p>
            <a
              href="mailto:larbiziadalaoui@gmail.com"
              className="mt-3 block text-sm text-indigo-400 transition hover:text-indigo-300"
            >
              larbiziadalaoui@gmail.com
            </a>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              If you don’t see my email, please check your spam folder.
            </p>
          </div>
        </div>
        <p className="mt-12 border-t border-white/[0.06] pt-8 text-center text-xs text-white/35">
          © {new Date().getFullYear()} Ziad UI Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
