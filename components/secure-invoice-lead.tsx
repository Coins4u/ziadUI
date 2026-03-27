"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { COUNTRIES } from "@/lib/countries";

type Props = {
  productSlug: string;
  productName: string;
  priceLabel: string;
};

export function SecureInvoiceLead({ productSlug, productName, priceLabel }: Props) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "success">("form");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedEmail, setConfirmedEmail] = useState("");

  const dialogId = useId();
  const titleId = useId();
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const resetAndClose = useCallback(() => {
    setOpen(false);
    setStep("form");
    setFullName("");
    setEmail("");
    setCountry("");
    setError(null);
    setConfirmedEmail("");
    setBusy(false);
  }, []);

  const openModal = useCallback(() => {
    setStep("form");
    setError(null);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = requestAnimationFrame(() => firstFieldRef.current?.focus());
    return () => cancelAnimationFrame(t);
  }, [open, step]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") resetAndClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, resetAndClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/send-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          country: country.trim(),
          productSlug,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      setConfirmedEmail(email.trim());
      setStep("success");
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 ring-1 ring-white/10 transition hover:bg-indigo-400"
      >
        Get your payment link
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center sm:p-6"
          role="presentation"
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={resetAndClose}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            id={dialogId}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0E14] shadow-[0_0_0_1px_rgba(99,102,241,0.12),0_32px_90px_-20px_rgba(0,0,0,0.85)]"
          >
            <div className="border-b border-white/[0.08] bg-gradient-to-r from-indigo-500/15 via-transparent to-violet-500/10 px-6 py-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-300/90">
                    Payment link request
                  </p>
                  <h2 id={titleId} className="mt-1 text-lg font-semibold tracking-tight text-white">
                    {productName}
                  </h2>
                  <p className="mt-1 font-mono text-sm text-white/50">{priceLabel}</p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-lg p-2 text-white/45 transition hover:bg-white/[0.06] hover:text-white"
                  aria-label="Close dialog"
                >
                  <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {step === "form" ? (
              <form onSubmit={handleSubmit} className="px-6 py-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="inv-name" className="block text-xs font-medium text-white/55">
                      Full name
                    </label>
                    <input
                      ref={firstFieldRef}
                      id="inv-name"
                      name="fullName"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#12161F] px-3 py-2.5 text-sm text-white outline-none ring-indigo-500/0 transition placeholder:text-white/30 focus:border-indigo-500/40 focus:ring-2 focus:ring-indigo-500/25"
                      placeholder="As it should appear on the invoice"
                    />
                  </div>
                  <div>
                    <label htmlFor="inv-email" className="block text-xs font-medium text-white/55">
                      Email address
                    </label>
                    <input
                      id="inv-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#12161F] px-3 py-2.5 text-sm text-white outline-none ring-indigo-500/0 transition placeholder:text-white/30 focus:border-indigo-500/40 focus:ring-2 focus:ring-indigo-500/25"
                      placeholder="you@company.com"
                    />
                    <p className="mt-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200/90">
                      <strong className="font-semibold text-amber-100">Note:</strong> Please ensure
                      your email is 100% correct. Your secure invoice and digital assets will be sent
                      to this address; if the email is incorrect, the invoice will be lost.
                    </p>
                  </div>
                  <div>
                    <label htmlFor="inv-country" className="block text-xs font-medium text-white/55">
                      Country
                    </label>
                    <select
                      id="inv-country"
                      name="country"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#12161F] px-3 py-2.5 text-sm text-white outline-none ring-indigo-500/0 transition focus:border-indigo-500/40 focus:ring-2 focus:ring-indigo-500/25"
                    >
                      <option value="">Select country…</option>
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="mt-6 w-full rounded-lg bg-indigo-500 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {busy ? "Sending…" : "Send me the payment link"}
                </button>
                <p className="mt-3 text-center text-[11px] text-white/35">
                  Encrypted request · We never sell your details
                </p>
              </form>
            ) : (
              <div className="px-6 py-8 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30">
                  <svg className="size-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="mt-5 text-base font-semibold text-white">Your order is ready!</p>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  I just sent your payment link to{" "}
                  <span className="font-mono text-indigo-300">{confirmedEmail}</span>. Please check
                  your inbox (and spam folder) to complete your purchase.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-8 w-full rounded-lg border border-white/[0.14] py-2.5 text-sm font-medium text-white/85 transition hover:bg-white/[0.06]"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
