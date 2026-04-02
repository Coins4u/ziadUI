/** Canonical site URL (https://uicomponent.dev) for links in transactional emails. Override with NEXT_PUBLIC_APP_URL. */
export function getAppBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`;
  return "https://uicomponent.dev";
}
