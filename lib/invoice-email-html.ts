import { escapeHtml } from "@/lib/html-escape";

export type InvoiceEmailParams = {
  customerName: string;
  customerEmail: string;
  country: string;
  productName: string;
  brandName: string;
  paymentUrl: string;
  amountFormatted: string;
  baseUrl: string;
};

const ORDER_FROM = "larbiziadalaoui@gmail.com";

export function buildInvoiceEmailHtml(p: InvoiceEmailParams): string {
  const name = escapeHtml(p.customerName);
  const custEmail = escapeHtml(p.customerEmail);
  const country = escapeHtml(p.country);
  const product = escapeHtml(p.productName);
  const brand = escapeHtml(p.brandName);
  const amount = escapeHtml(p.amountFormatted);
  const paymentHref = p.paymentUrl.replace(/"/g, "%22");
  const paymentDisplay = escapeHtml(p.paymentUrl);
  const refunds = escapeHtml(`${p.baseUrl}/refunds`);
  const terms = escapeHtml(`${p.baseUrl}/terms`);
  const invoiceRef = `INV-${Date.now().toString(36).toUpperCase()}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width" />
  <title>Secure Invoice — ${product}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Georgia,'Times New Roman',serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #cbd5e1;border-radius:4px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%);padding:28px 32px;color:#ffffff;">
              <p style="margin:0;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;opacity:0.85;">Your order is ready!</p>
              <p style="margin:8px 0 0;font-size:22px;font-weight:700;font-family:Arial,sans-serif;">${brand}</p>
              <p style="margin:16px 0 0;font-size:12px;font-family:Arial,sans-serif;opacity:0.9;">Invoice reference: <strong style="color:#fff;">${invoiceRef}</strong></p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;font-family:Arial,sans-serif;font-size:15px;line-height:1.65;color:#334155;">
              <p style="margin:0 0 16px;">Hello ${name},</p>
              <p style="margin:0 0 16px;">Thanks for checking out <strong>${brand}</strong>. Your payment link is ready.</p>
              <table role="presentation" width="100%" cellpadding="10" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:4px;margin-bottom:20px;background:#fafafa;">
                <tr>
                  <td style="font-family:Arial,sans-serif;font-size:12px;color:#64748b;text-transform:uppercase;letter-spacing:0.06em;">Bill to</td>
                </tr>
                <tr>
                  <td style="font-family:Arial,sans-serif;font-size:14px;color:#0f172a;">
                    <strong>${name}</strong><br />
                    ${custEmail}<br />
                    ${country}
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 16px;">Please use the secure link below to complete payment. Once it’s done, I’ll send your digital assets to this email address:</p>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                <tr>
                  <td style="background:#fef3c7;border:1px solid #f59e0b;border-radius:4px;padding:16px 20px;font-size:14px;color:#78350f;">
                    <strong>Payment:</strong> This link opens the secure checkout page. If you have any trouble, just reply to this email.
                  </td>
                </tr>
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
                <tr>
                  <td style="border-radius:6px;background:#0f172a;">
                    <a href="${paymentHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:14px 28px;font-family:Arial,sans-serif;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">Open payment link</a>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 8px;font-size:13px;color:#64748b;">Or copy this URL into your browser:</p>
              <p style="margin:0 0 24px;font-size:12px;word-break:break-all;font-family:monospace;color:#475569;">${paymentDisplay}</p>
              <table role="presentation" width="100%" cellpadding="12" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:4px;margin-bottom:24px;">
                <tr>
                  <td style="font-family:Arial,sans-serif;font-size:13px;color:#64748b;">Line item</td>
                  <td align="right" style="font-family:Arial,sans-serif;font-size:13px;color:#64748b;">Amount</td>
                </tr>
                <tr>
                  <td style="font-family:Arial,sans-serif;font-size:15px;font-weight:600;color:#0f172a;padding-top:8px;">${product} — commercial license</td>
                  <td align="right" style="font-family:Arial,sans-serif;font-size:15px;font-weight:600;color:#0f172a;padding-top:8px;">${amount}</td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;color:#94a3b8;">If you didn’t request this email, you can safely ignore it.</p>
            </td>
          </tr>
          <tr>
            <td style="background:#f8fafc;padding:24px 32px;border-top:1px solid #e2e8f0;font-family:Arial,sans-serif;font-size:12px;line-height:1.6;color:#64748b;">
              <p style="margin:0 0 12px;">
                <a href="${refunds}" style="color:#1e40af;text-decoration:underline;">Refund Policy</a>
                &nbsp;·&nbsp;
                <a href="${terms}" style="color:#1e40af;text-decoration:underline;">Terms of Service</a>
              </p>
              <p style="margin:0;">Support: <a href="mailto:${ORDER_FROM}" style="color:#1e40af;">${ORDER_FROM}</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const INVOICE_FROM_ADDRESS = ORDER_FROM;

export type AdminOrderNotifyParams = {
  buyerName: string;
  buyerEmail: string;
  country: string;
  productName: string;
  productSlug: string;
  amountFormatted: string;
  paymentUrl: string;
  submittedAtIso: string;
};

export function buildAdminOrderNotifyHtml(p: AdminOrderNotifyParams): string {
  const name = escapeHtml(p.buyerName);
  const email = escapeHtml(p.buyerEmail);
  const mailtoHref = `mailto:${encodeURIComponent(p.buyerEmail)}`;
  const country = escapeHtml(p.country);
  const product = escapeHtml(p.productName);
  const slug = escapeHtml(p.productSlug);
  const amount = escapeHtml(p.amountFormatted);
  const when = escapeHtml(p.submittedAtIso);
  const href = p.paymentUrl.replace(/"/g, "%22");
  const urlDisplay = escapeHtml(p.paymentUrl);

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,sans-serif;font-size:14px;color:#0f172a;">
  <p style="margin:0 0 16px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;">New lead / order request</p>
  <table role="presentation" cellpadding="8" cellspacing="0" style="background:#fff;border:1px solid #e2e8f0;border-radius:6px;max-width:560px;">
    <tr><td colspan="2" style="border-bottom:1px solid #e2e8f0;font-weight:700;padding-bottom:12px;">Buyer</td></tr>
    <tr><td style="color:#64748b;width:120px;">Name</td><td>${name}</td></tr>
    <tr><td style="color:#64748b;">Email</td><td><a href="${mailtoHref}">${email}</a></td></tr>
    <tr><td style="color:#64748b;">Country</td><td>${country}</td></tr>
    <tr><td colspan="2" style="border-bottom:1px solid #e2e8f0;font-weight:700;padding:16px 8px 12px;">Order</td></tr>
    <tr><td style="color:#64748b;">Product</td><td>${product}</td></tr>
    <tr><td style="color:#64748b;">Slug</td><td><code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;">${slug}</code></td></tr>
    <tr><td style="color:#64748b;">Amount</td><td><strong>${amount}</strong></td></tr>
    <tr><td style="color:#64748b;">Payment link</td><td><a href="${href}">${urlDisplay}</a></td></tr>
    <tr><td style="color:#64748b;">Submitted</td><td>${when}</td></tr>
  </table>
  <p style="margin:16px 0 0;font-size:12px;color:#94a3b8;">This is an internal copy. The buyer was sent their own email with the payment link.</p>
</body>
</html>`;
}

export function buildAdminOrderNotifyText(p: AdminOrderNotifyParams): string {
  return [
    "New lead / order request",
    "",
    "Buyer",
    `  Name:    ${p.buyerName}`,
    `  Email:   ${p.buyerEmail}`,
    `  Country: ${p.country}`,
    "",
    "Order",
    `  Product:      ${p.productName}`,
    `  Slug:         ${p.productSlug}`,
    `  Amount:       ${p.amountFormatted}`,
    `  Payment link: ${p.paymentUrl}`,
    `  Submitted:    ${p.submittedAtIso}`,
    "",
    "The buyer received a separate email with the payment link.",
  ].join("\n");
}
