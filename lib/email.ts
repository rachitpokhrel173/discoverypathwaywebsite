import { siteConfig } from "@/lib/utils";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export type EmailResult = { ok: true } | { ok: false };

/**
 * Email an enquiry to the office through Resend, as a two-column table.
 * Without RESEND_API_KEY (local development) it logs the enquiry and reports success,
 * so forms stay usable while testing.
 */
export async function sendEnquiryEmail({
  heading,
  subject,
  rows,
  replyTo,
  links = [],
}: {
  heading: string;
  subject: string;
  rows: [string, string][];
  replyTo?: string;
  /** One-click action buttons under the table (e.g. "Confirm on WhatsApp"). */
  links?: { label: string; href: string }[];
}): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(`RESEND_API_KEY is not set: "${subject}" was NOT emailed.`, Object.fromEntries(rows));
    return { ok: true };
  }

  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Discovery Pathway Website <website@discoverypathway.edu.np>";
  const html =
    `<h2>${escapeHtml(heading)}</h2><table cellpadding="6" style="border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="font-weight:bold;vertical-align:top">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
      )
      .join("") +
    `</table>` +
    links
      .map(
        (l) =>
          `<p style="margin:14px 0 0"><a href="${escapeHtml(l.href)}" style="display:inline-block;background:#2453A5;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold">${escapeHtml(l.label)}</a></p>`
      )
      .join("");
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), ...links.map((l) => `${l.label}: ${l.href}`)].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], ...(replyTo ? { reply_to: replyTo } : {}), subject, html, text }),
  });

  if (!res.ok) {
    console.error("Resend failed:", res.status, await res.text());
    return { ok: false };
  }
  return { ok: true };
}
