import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy — Ziad UI Labs",
  description: "How Ziad UI Labs collects, uses, and protects personal data.",
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      intro="This Privacy Policy explains how Ziad UI Labs (“I”, “me”) handles personal data when you visit the website, contact me, or request a payment link. I collect only what I need to run the business and support customers."
    >
      <section>
        <h2 className="text-base font-semibold text-white">1. Data controller</h2>
        <p className="mt-2">
          The controller responsible for data described here is Ziad UI Labs. For privacy requests,
          email{" "}
          <a
            href="mailto:larbiziadalaoui@gmail.com"
            className="text-indigo-400 hover:text-indigo-300"
          >
            larbiziadalaoui@gmail.com
          </a>{" "}
          with “Privacy” in the subject line.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">2. Data we collect</h2>
        <ul className="mt-2 list-inside list-disc space-y-2">
          <li>
            <strong className="text-white/80">Contact and account data:</strong> name, work email,
            company name, billing address, and messages you send us (including pre-sales questions
            via email).
          </li>
          <li>
            <strong className="text-white/80">Transaction data:</strong> order details, tier
            purchased, payment status, and tax identifiers where required. Payment card data is
            processed by our payment service provider; we do not store full card numbers on our own
            servers.
          </li>
          <li>
            <strong className="text-white/80">Technical data:</strong> IP address, browser type,
            device type, and approximate location derived from IP when our hosting or analytics tools
            log standard server events.
          </li>
          <li>
            <strong className="text-white/80">Delivery data:</strong> GitHub usernames or email
            addresses used solely to grant repository or ZIP access for licensed packages.
          </li>
        </ul>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">3. Purposes and legal bases</h2>
        <p className="mt-2">
          We use data to fulfill contracts (deliver licenses, invoicing, support), pursue legitimate
          interests (fraud prevention, security, product improvement, analytics in aggregate form),
          and comply with legal obligations (tax and accounting records). Where EU/UK GDPR applies,
          we rely on contract, legitimate interests, or consent as appropriate for the processing
          activity.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">4. Cookies and similar technologies</h2>
        <p className="mt-2">
          We may use strictly necessary cookies for security and session operation. If we enable
          optional analytics or marketing cookies, we will describe them in a cookie notice and,
          where required, ask for your consent before non-essential cookies are set.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">5. Sharing</h2>
        <p className="mt-2">
          We share data with processors who help us run the business: hosting (for example Vercel
          or similar), email delivery, payment processors, and GitHub for access management. They
          may only process data on our instructions and under appropriate agreements. We do not sell
          your personal data.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">6. International transfers</h2>
        <p className="mt-2">
          If data is stored or processed outside your country (for example on EU or US cloud
          infrastructure), we use safeguards such as standard contractual clauses or equivalent
          mechanisms where required by law.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">7. Retention</h2>
        <p className="mt-2">
          We keep order and invoice records for as long as tax and commercial law requires.
          Marketing or support conversations are retained for a reasonable period to handle
          follow-ups, then deleted or anonymized unless we must keep them for disputes.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">8. Your rights</h2>
        <p className="mt-2">
          Depending on your location, you may have rights to access, rectify, erase, restrict, or
          object to certain processing, and to data portability. You may lodge a complaint with your
          local supervisory authority. To exercise rights, contact us at the email above; we may need
          to verify your identity.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">9. Children</h2>
        <p className="mt-2">
          Our products are intended for businesses and adult professionals. We do not knowingly
          collect data from children under 16.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">10. Changes</h2>
        <p className="mt-2">
          We may update this Policy from time to time. The “Last updated” date at the top reflects
          the latest revision.
        </p>
      </section>
    </LegalPageShell>
  );
}
