import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import type { SendMailOptions } from "nodemailer";
import {
  buildAdminOrderNotifyHtml,
  buildAdminOrderNotifyText,
  buildInvoiceEmailHtml,
  INVOICE_FROM_ADDRESS,
} from "@/lib/invoice-email-html";
import { getProductCheckoutUrl } from "@/lib/checkout";
import { getProductBySlug } from "@/lib/products";
import { getAppBaseUrl } from "@/lib/site-url";

export const runtime = "nodejs";

const BRAND_NAME = "Ziad UI Labs";
const FROM_NAME = "Ziad's | DataDraft Solutions UI Components";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("fullName" in body) ||
    !("email" in body) ||
    !("country" in body) ||
    !("productSlug" in body)
  ) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const fullName = String((body as Record<string, unknown>).fullName ?? "").trim();
  const email = String((body as Record<string, unknown>).email ?? "").trim();
  const country = String((body as Record<string, unknown>).country ?? "").trim();
  const productSlug = String((body as Record<string, unknown>).productSlug ?? "").trim();

  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json({ error: "Please enter a valid full name." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (country.length < 2 || country.length > 120) {
    return NextResponse.json({ error: "Please select or enter a valid country." }, { status: 400 });
  }

  const product = getProductBySlug(productSlug);
  if (!product) {
    return NextResponse.json({ error: "Unknown product." }, { status: 400 });
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!smtpHost || !smtpUser || !smtpPass) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS on the server.",
      },
      { status: 503 },
    );
  }

  const port = Number(process.env.SMTP_PORT ?? "587");
  const secure = process.env.SMTP_SECURE === "true";

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port,
    secure,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const paymentUrl = getProductCheckoutUrl(product.slug);
  const amountFormatted = new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(product.priceEur);

  const baseUrl = getAppBaseUrl();
  const html = buildInvoiceEmailHtml({
    customerName: fullName,
    customerEmail: email,
    country,
    productName: product.name,
    brandName: BRAND_NAME,
    paymentUrl,
    amountFormatted,
    baseUrl,
  });

  const text = [
    `Hello ${fullName},`,
    "",
    `Thanks for checking out ${BRAND_NAME}. Your order is ready!`,
    "",
    `Here’s your payment link. Once it’s completed, I’ll send your download/access details to this email address:`,
    paymentUrl,
    "",
    `Product: ${product.name}`,
    `Amount: ${amountFormatted}`,
    `Country: ${country}`,
    "",
    `Refund Policy: ${baseUrl}/refunds`,
    `Terms of Service: ${baseUrl}/terms`,
    `Support: ${INVOICE_FROM_ADDRESS}`,
  ].join("\n");

  const backupAuditEmail = process.env.BACKUP_AUDIT_EMAIL?.trim();
  const bccAddress =
    backupAuditEmail && isValidEmail(backupAuditEmail) ? backupAuditEmail : undefined;
  if (backupAuditEmail && !bccAddress) {
    console.warn(
      "[send-invoice] BACKUP_AUDIT_EMAIL is set but invalid; BCC skipped. Fix the address in .env.local.",
    );
  }

  const mail: SendMailOptions = {
    from: `"${FROM_NAME}" <${INVOICE_FROM_ADDRESS}>`,
    to: email,
    replyTo: INVOICE_FROM_ADDRESS,
    subject: `Your payment link for ${product.name}`,
    text,
    html,
  };

  if (bccAddress) {
    mail.bcc = bccAddress;
  }

  try {
    await transporter.sendMail(mail);
    if (bccAddress) {
      console.log(
        `[AUDIT] - Invoice copy dispatched to backup vault for order from: ${email}`,
      );
    }
  } catch (e) {
    console.error("[send-invoice]", e);
    return NextResponse.json(
      { error: "We could not send the email. Please try again or contact support." },
      { status: 502 },
    );
  }

  const adminNotifyRaw =
    process.env.ADMIN_ORDER_NOTIFY_EMAIL?.trim() || process.env.SMTP_USER?.trim();
  const adminNotifyTo =
    adminNotifyRaw && isValidEmail(adminNotifyRaw) ? adminNotifyRaw : undefined;
  if (adminNotifyRaw && !adminNotifyTo) {
    console.warn(
      "[send-invoice] ADMIN_ORDER_NOTIFY_EMAIL / SMTP_USER invalid; admin notification skipped.",
    );
  }

  const submittedAtIso = new Date().toISOString();
  const adminParams = {
    buyerName: fullName,
    buyerEmail: email,
    country,
    productName: product.name,
    productSlug: product.slug,
    amountFormatted,
    paymentUrl,
    submittedAtIso,
  };

  if (adminNotifyTo) {
    try {
      await transporter.sendMail({
        from: `"${FROM_NAME}" <${INVOICE_FROM_ADDRESS}>`,
        to: adminNotifyTo,
        replyTo: email,
        subject: `[${BRAND_NAME}] Order request: ${product.name} — ${email}`,
        text: buildAdminOrderNotifyText(adminParams),
        html: buildAdminOrderNotifyHtml(adminParams),
      });
    } catch (e) {
      console.error("[send-invoice] admin notification failed", e);
    }
  }

  return NextResponse.json({ ok: true });
}
