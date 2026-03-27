import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal-page-shell";

export const metadata: Metadata = {
  title: "Refund Policy — Ziad UI Labs",
  description: "Refund and cancellation policy for Ziad UI Labs digital licenses.",
};

export default function RefundsPage() {
  return (
    <LegalPageShell
      title="Refund Policy"
      intro="Ziad UI Labs sells digital goods: source code, design tokens, and documentation delivered electronically. This policy explains when refunds may or may not apply so expectations are clear before purchase."
    >
      <section>
        <h2 className="text-base font-semibold text-white">1. General rule — digital delivery</h2>
        <p className="mt-2">
          Because our products are intangible and reproducible,{" "}
          <strong className="text-white/85">
            all license fees are generally non-refundable once access has been granted
          </strong>
          . “Access” means we have provided you with the agreed delivery mechanism — for example a
          GitHub repository invitation accepted by you, a download link for a ZIP archive, or another
          documented handoff method confirmed in your order.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">2. Before access is granted</h2>
        <p className="mt-2">
          If you cancel in writing before we grant repository or file access, and no confidential
          materials have been disclosed, we may cancel the order and refund the payment at our
          discretion, minus any non-recoverable payment-processor fees. This does not apply if work
          has already begun under a custom statement of work.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">3. Duplicate or erroneous charges</h2>
        <p className="mt-2">
          If you were charged twice for the same tier due to a technical error, or if we failed to
          deliver access within the timeframe stated in your order confirmation, contact{" "}
          <a
            href="mailto:larbiziadalaoui@gmail.com"
            className="text-indigo-400 hover:text-indigo-300"
          >
            larbiziadalaoui@gmail.com
          </a>{" "}
          within fourteen (14) days of the charge. We will investigate and, where appropriate,
          refund the duplicate amount or remedy access without undue delay.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">4. Compatibility and fit</h2>
        <p className="mt-2">
          You are responsible for verifying that our stated stack (for example Next.js and Tailwind
          versions) matches your project before buying.{" "}
          <strong className="text-white/85">
            Dissatisfaction with stylistic choices, subjective “fit”, or a decision not to integrate
            the kit after access was granted does not entitle you to a refund
          </strong>
          , unless mandatory consumer law in your country provides otherwise.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">5. Chargebacks</h2>
        <p className="mt-2">
          Please contact us before initiating a payment dispute. Chargebacks filed after successful
          delivery of licensed materials may result in revocation of access and may be treated as a
          breach of our Terms of Service.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">6. EU / UK consumers</h2>
        <p className="mt-2">
          If you qualify as a consumer under EU or UK law, you may have a statutory right to withdraw
          from distance contracts within fourteen days. However, when you expressly consent to
          immediate delivery of digital content and acknowledge that you lose the right of
          withdrawal once delivery begins, that exception often applies to digital goods like ours.
          The checkout flow or order email should restate this where required.
        </p>
      </section>
      <section>
        <h2 className="text-base font-semibold text-white">7. Contact</h2>
        <p className="mt-2">
          Refund questions:{" "}
          <a
            href="mailto:larbiziadalaoui@gmail.com"
            className="text-indigo-400 hover:text-indigo-300"
          >
            larbiziadalaoui@gmail.com
          </a>{" "}
          — include your order reference and the email used at purchase.
        </p>
      </section>
    </LegalPageShell>
  );
}
