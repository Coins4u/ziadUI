"use client";

import { useEffect } from "react";

export function CheckoutRedirect({ url }: { url: string }) {
  useEffect(() => {
    window.location.assign(url);
  }, [url]);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
        <p className="text-white/70">Opening secure checkout…</p>
        <a
          href={url}
          className="mt-4 inline-block text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          Continue to checkout if nothing happens →
        </a>
      </div>
    </main>
  );
}
