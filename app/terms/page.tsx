import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Terms of Service — Ziad UI Labs",
  description: "Terms governing use of the Ziad UI Labs website and purchase of software licenses.",
};

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms of Service"
      intro="These Terms of Service (“Terms”) govern your access to the Site and any purchase of digital products or licenses from Ziad UI Labs (“I”, “me”, “my”). By using the Site or placing an order, you agree to these Terms."
    >
      <section>
        <h2 className="text-base font-semibold text-white">1. Who we are</h2>
        <p className="mt-2">
          Ziad UI Labs is a solo studio that creates and sells premium UI component libraries and
          related digital materials. Support is handled through the contact details published on the
          Site.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">2. Eligibility and accounts</h2>
        <p className="mt-2">
          You must have the legal capacity to enter a contract in your jurisdiction. If you purchase
          on behalf of a company, you represent that you are authorized to bind that organization.
          Where we offer access-controlled delivery (for example GitHub invitations), you are
          responsible for keeping credentials secure and for activity under your account.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">3. Orders, pricing, and taxes</h2>
        <p className="mt-2">
          Product descriptions, tiers, and prices on the Site are an invitation to treat unless
          stated otherwise. We may change pricing or packaging with notice on the Site; your
          completed order is priced as confirmed at checkout or on your invoice. Applicable taxes
          (such as VAT) may be charged based on your location and our tax obligations; amounts will
          be shown or invoiced as required.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">4. License to software</h2>
        <p className="mt-2">
          When you pay for a tier, we grant you the commercial rights described in our{" "}
          <a href="/licensing" className="text-indigo-400 hover:text-indigo-300">
            Commercial License
          </a>{" "}
          summary and in your order or written agreement. The software is licensed, not sold,
          except for the rights expressly granted. All other rights remain with Ziad UI Labs and its
          licensors.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">5. Acceptable use</h2>
        <p className="mt-2">
          You may not use the Site or our materials to violate law, harass others, distribute
          malware, scrape the Site in a way that impairs service, or resell our source code as a
          competing UI kit, template marketplace listing, or standalone redistributable library
          except as expressly permitted in writing.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">6. Intellectual property</h2>
        <p className="mt-2">
          The Site, branding, documentation, and library code (except as licensed to you) are owned by
          Ziad UI Labs or its licensors. Open-source dependencies in our stacks remain under their
          respective licenses; our commercial grant applies to our proprietary package contents as
          defined at purchase.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">7. Disclaimers</h2>
        <p className="mt-2">
          Our materials are provided on an “as is” and “as available” basis to the fullest extent
          permitted by law. We do not warrant uninterrupted or error-free operation of the Site or
          that components will meet every regulatory requirement for your industry without your own
          review and testing.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">8. Limitation of liability</h2>
        <p className="mt-2">
          To the maximum extent permitted by applicable law, Ziad UI Labs shall not be liable for
          indirect, incidental, special, consequential, or punitive damages, or loss of profits,
          data, or goodwill, arising from your use of the Site or licensed materials. Our aggregate
          liability for claims relating to a given order is limited to the amount you paid us for
          that order unless mandatory law requires otherwise.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">9. Changes</h2>
        <p className="mt-2">
          We may update these Terms by posting a revised version on the Site with a new “Last
          updated” date. Material changes to terms governing future purchases will apply to orders
          placed after the change unless we notify you otherwise.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">10. Governing law</h2>
        <p className="mt-2">
          Unless mandatory consumer protection rules in your country require otherwise, these Terms
          are governed by the laws of the <strong className="text-white/80">Kingdom of Morocco</strong>
          , without regard to conflict-of-law principles. Courts located in Morocco shall have
          non-exclusive jurisdiction, subject to any rights you may have as a consumer.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">11. Contact</h2>
        <p className="mt-2">
          <a
            href="mailto:larbiziadalaoui@gmail.com"
            className="text-indigo-400 hover:text-indigo-300"
          >
            larbiziadalaoui@gmail.com
          </a>
        </p>
      </section>
    </LegalPageShell>
  );
}
