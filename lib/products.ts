export type Product = {
  slug: string;
  name: string;
  tagline: string;
  priceEur: number;
  popular?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    slug: "starter",
    name: "Starter Kit",
    tagline: "Essential primitives and layout patterns.",
    priceEur: 15.23,
  },
  {
    slug: "component-core",
    name: "Standard Layout Bundle",
    tagline: "Forms, tables, and feedback components.",
    priceEur: 26.34,
  },
  {
    slug: "saas-pro",
    name: "Professional Suite",
    tagline: "Billing UI, settings, and onboarding flows.",
    priceEur: 36.78,
  },
  {
    slug: "dashboard-atlas",
    name: "Full System Blueprint",
    tagline: "Charts, KPI cards, and dense data layouts.",
    priceEur: 48.98,
  },
  {
    slug: "ecommerce-suite",
    name: "Pro Workflow",
    tagline: "Storefront blocks, cart, and checkout patterns.",
    priceEur: 25.32,
    popular: true,
  },
  {
    slug: "admin-console",
    name: "Premium Interface Pack",
    tagline: "RBAC views, audit logs, and operator tools.",
    priceEur: 37.13,
  },
  {
    slug: "design-system-pro",
    name: "Ultra Framework",
    tagline: "Tokens, themes, and Figma-aligned React kits.",
    priceEur: 45.09,
  },
  {
    slug: "developer-vault",
    name: "Elite Digital",
    tagline: "All packages, private registry, and early access.",
    priceEur: 68.24,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
