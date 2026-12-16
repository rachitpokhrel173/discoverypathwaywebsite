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
}: {
  heading: string;
  subject: string;
  rows: [string, string][];
  replyTo?: string;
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
    `</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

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
