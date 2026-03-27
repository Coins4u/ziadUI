/**
 * International number only, no + or spaces (e.g. Morocco mobile: 212612345678).
 * Set NEXT_PUBLIC_WHATSAPP_PHONE in .env.local for production.
 */
export const WHATSAPP_PHONE_DIGITS = (
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "212600000000"
).replace(/\D/g, "");

export function whatsappMessageUrl(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE_DIGITS}?text=${encodeURIComponent(message)}`;
}

/** Opens WhatsApp without a pre-filled message (e.g. footer). */
export function whatsappOpenUrl() {
  return `https://wa.me/${WHATSAPP_PHONE_DIGITS}`;
}

/** Human-readable + prefix for UI (digits only in WHATSAPP_PHONE_DIGITS). */
export function whatsappDisplayLabel() {
  return `+${WHATSAPP_PHONE_DIGITS}`;
}
