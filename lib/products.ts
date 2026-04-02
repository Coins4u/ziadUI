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
    tagline:
      "A foundational library of 50+ essential Tailwind CSS buttons, forms, and input components.",
    priceEur: 15.23,
  },
  {
    slug: "component-core",
    name: "Standard Layout Bundle",
    tagline:
      "Premium dark-mode optimized UI components and navigation systems for modern web apps.",
    priceEur: 26.34,
  },
  {
    slug: "saas-pro",
    name: "Professional Suite",
    tagline: "Full-page SaaS landing templates and conversion-optimized marketing blocks.",
    priceEur: 36.78,
  },
  {
    slug: "dashboard-atlas",
    name: "Full System Blueprint",
    tagline:
      "Advanced data-visualization components, including interactive tables, charts, and filtering systems.",
    priceEur: 48.98,
  },
  {
    slug: "ecommerce-suite",
    name: "Premium Interface Pack",
    tagline:
      "A specialized E-commerce UI kit featuring product grids, checkout flows, and shopping cart layouts.",
    priceEur: 25.32,
  },
  {
    slug: "admin-console",
    name: "Pro Workflow",
    tagline:
      "A complete Next.js admin dashboard template with integrated authentication UI and state management.",
    priceEur: 37.13,
    popular: true,
  },
  {
    slug: "design-system-pro",
    name: "Ultra Framework",
    tagline:
      "High-performance animation presets and motion-design frameworks for interactive user experiences.",
    priceEur: 45.09,
  },
  {
    slug: "developer-vault",
    name: "Elite Digital",
    tagline:
      "The complete design system including Figma source files, React components, and a custom theme engine.",
    priceEur: 68.24,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
