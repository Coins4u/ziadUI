import Link from "next/link";
import { notFound } from "next/navigation";
import { SecureInvoiceLead } from "@/components/secure-invoice-lead";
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

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product — Ziad UI Labs" };
  return {
    title: `${product.name} — Ziad UI Labs`,
    description: product.tagline,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const priceLabel = formatPrice(product.priceEur);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/#products"
          className="text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
        >
          ← All packages
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 text-lg text-white/55">{product.tagline}</p>
        <p className="mt-8 font-mono text-4xl font-semibold text-white">
          {priceLabel}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-white/45">
          Enter your details and I’ll email you a secure payment link for this package. After you
          complete payment, you’ll receive GitHub or ZIP delivery. For full terms,
          see our{" "}
          <Link href="/licensing" className="text-indigo-400 hover:text-indigo-300">
            licensing page
          </Link>
          .
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <SecureInvoiceLead
            productSlug={product.slug}
            productName={product.name}
            priceLabel={priceLabel}
          />
          <Link
            href={`/docs/${product.slug}`}
            className="inline-flex items-center justify-center rounded-lg border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/[0.2]"
          >
            View Documentation
          </Link>
        </div>
      </div>
    </main>
  );
}
