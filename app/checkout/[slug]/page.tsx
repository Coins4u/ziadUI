import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckoutRedirect } from "@/components/checkout-redirect";
import { getProductCheckoutUrl, isExternalCheckoutUrl } from "@/lib/checkout";
import { PRODUCTS, getProductBySlug } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function CheckoutPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const checkoutUrl = getProductCheckoutUrl(slug);
  if (isExternalCheckoutUrl(checkoutUrl)) {
    return <CheckoutRedirect url={checkoutUrl} />;
  }

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold tracking-tight text-white">Checkout</h1>
        <p className="mt-2 text-white/50">{product.name}</p>
        <p className="mt-6 text-sm leading-relaxed text-white/55">
          Prefer an itemized invoice by email? Open the product page and use{" "}
          <strong className="text-white/75">Get your payment link</strong>. This page is only used
          when checkout URLs need configuration — see{" "}
          <span className="font-mono text-white/60">lib/checkout.ts</span>.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href={`/products/${slug}`}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
          >
            Get your payment link
          </Link>
          <a
            href="mailto:larbiziadalaoui@gmail.com?subject=Checkout%20—%20"
            className="inline-flex items-center justify-center rounded-lg border border-white/[0.12] px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/[0.2]"
          >
            Email larbiziadalaoui@gmail.com
          </a>
          <Link
            href={`/products/${slug}`}
            className="text-center text-sm text-indigo-400 hover:text-indigo-300"
          >
            ← Back to product
          </Link>
        </div>
      </div>
    </main>
  );
}
