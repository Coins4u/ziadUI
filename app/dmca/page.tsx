import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "DMCA & Ownership — Ziad UI Labs",
  description: "Copyright ownership and infringement notices for Ziad UI Labs materials.",
};

export default function DmcaPage() {
  return (
    <LegalPageShell
      title="DMCA / Ownership"
      intro="Ziad UI Labs owns or controls the copyright in its proprietary component libraries, documentation, branding, and related marketing materials offered for sale on this Site. This page describes ownership and how to report unauthorized use of the work, using a notice framework similar to the U.S. Digital Millennium Copyright Act (DMCA) for platforms that require it."
    >
      <section>
        <h2 className="text-base font-semibold text-white">1. Our rights</h2>
        <p className="mt-2">
          The compiled packages, example code authored by us, written documentation, screenshots we
          produce, and the “Ziad UI Labs” name and logos are protected by copyright and trademark
          law where applicable. Customers receive only the rights expressly granted in their
          commercial license — not ownership of our intellectual property.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">2. Third-party and open-source</h2>
        <p className="mt-2">
          Our products may depend on open-source software (for example React or Tailwind CSS) under
          their respective licenses. Those components remain the property of their licensors. Our
          commercial terms apply to the proprietary layers we add on top and to our curated package
          distributions as sold to you.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">3. Reporting infringement of our work</h2>
        <p className="mt-2">
          If you believe someone is unlawfully copying or redistributing our paid libraries (for
          example republishing our ZIP on a warez site or reselling our kit as their own product),
          please send a detailed notice to{" "}
          <a
            href="mailto:larbiziadalaoui@gmail.com"
            className="text-indigo-400 hover:text-indigo-300"
          >
            larbiziadalaoui@gmail.com
          </a>{" "}
          with the subject <span className="font-mono text-white/70">DMCA / Infringement</span>.
          Include:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2">
          <li>Identification of our original work (product name, URL on our Site, or order context).</li>
          <li>
            The URL or location where the unauthorized material appears, with enough detail for us
            to locate it.
          </li>
          <li>Your name, address, telephone number, and email.</li>
          <li>
            A statement that you have a good-faith belief the use is not authorized by us, the
            copyright owner, or the law.
          </li>
          <li>
            A statement, under penalty of perjury where applicable, that the information in your
            notice is accurate and that you are authorized to act on behalf of the owner of the
            exclusive right allegedly infringed.
          </li>
          <li>Your physical or electronic signature.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">4. Counter-notification</h2>
        <p className="mt-2">
          If material you posted was removed due to our complaint and you believe the removal was
          mistaken, you may submit a counter-notice including your contact details, identification
          of the removed content, a statement under penalty of perjury that you believe the material
          was removed by mistake, consent to jurisdiction if required, and your signature. We will
          follow applicable platform rules and law when handling counter-notices.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">5. Repeat infringers</h2>
        <p className="mt-2">
          We may terminate or suspend access for users who repeatedly violate our license terms or
          who we reasonably believe are engaged in systematic piracy of our materials.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">6. Not legal advice</h2>
        <p className="mt-2">
          This page summarizes how we handle ownership and notices. It is not a substitute for
          advice from a qualified attorney in your jurisdiction.
        </p>
      </section>
    </LegalPageShell>
  );
}
