/**
 * Per-product checkout URLs (Mysellauth — Tier1…Tier8 match PRODUCTS order in lib/products.ts).
 * Optional override: set NEXT_PUBLIC_CHECKOUT_URL with {{slug}} or base path (see below).
 */
const PRODUCT_CHECKOUT_URLS: Record<string, string> = {
  starter: "https://uicomponent.mysellauth.com/checkout/4fb567bf1ceee-0000011077219",
  "component-core": "https://uicomponent.mysellauth.com/checkout/3ce3738db1457-0000011077232",
  "saas-pro": "https://uicomponent.mysellauth.com/checkout/f05052e51c7d7-0000011077237",
  "dashboard-atlas": "https://uicomponent.mysellauth.com/checkout/78961a9f1c69c-0000011077276",
  "ecommerce-suite": "https://uicomponent.mysellauth.com/checkout/05904da223005-0000011078292",
  "admin-console": "https://uicomponent.mysellauth.com/checkout/13f54fa5c8d50-0000011078301",
  "design-system-pro": "https://uicomponent.mysellauth.com/checkout/afe9b469f7b73-0000011078311",
  "developer-vault": "https://uicomponent.mysellauth.com/checkout/10f03486e6660-0000011078320",
};

/**
 * If NEXT_PUBLIC_CHECKOUT_URL is set, it overrides the hardcoded map for slugs not listed above,
 * or use {{slug}} / base+slug pattern when you migrate to a single host.
 */
export function getProductCheckoutUrl(slug: string): string {
  const mapped = PRODUCT_CHECKOUT_URLS[slug];
  if (mapped) return mapped;

  const raw = process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim();
  if (!raw) {
    return `/checkout/${slug}`;
  }
  if (raw.includes("{{slug}}")) {
    return raw.replaceAll("{{slug}}", slug);
  }
  const base = raw.replace(/\/+$/, "");
  return `${base}/${slug}`;
}

export function isExternalCheckoutUrl(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}
