import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Documentation — Ziad UI Labs" };
  return {
    title: `${product.name} Docs — Ziad UI Labs`,
    description: `Documentation for ${product.name}.`,
  };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/#products" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
          ← Packages
        </Link>
        <h1 className="mt-6 font-mono text-2xl font-semibold text-white sm:text-3xl">
          {product.name}
        </h1>
        <p className="mt-2 text-white/50">Package documentation</p>

        <div className="mt-10 space-y-6 rounded-xl border border-white/[0.08] bg-[#12161F] p-6">
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{product.tagline}</p>
          </section>
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Install
            </h2>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-[#0B0E14] p-4 font-mono text-sm text-indigo-300">
              npm install @ziad/{product.slug}
            </pre>
          </section>
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Requirements
            </h2>
            <ul className="mt-2 list-inside list-disc text-sm text-white/55">
              <li>Next.js 15</li>
              <li>Tailwind CSS v4</li>
              <li>TypeScript</li>
            </ul>
          </section>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-white/50">
          For implementation assistance or API key issues, please email me at{" "}
          <a
            href="mailto:larbiziadalaoui@gmail.com"
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            larbiziadalaoui@gmail.com
          </a>
          . {`Response time: < 24 hours.`}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-6 inline-block text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          Get your payment link →
        </Link>
      </div>
    </main>
  );
}
