import { siteConfig } from "@/lib/utils";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export type EmailResult = { ok: true } | { ok: false };

export interface EmailRow {
  label: string;
  value: string;
  /** Makes the value a link: tel:, mailto:, wa.me or a page on the site. */
  href?: string;
}

export interface EmailAction {
  label: string;
  href: string;
  style?: "whatsapp" | "primary" | "secondary";
}

export interface EnquiryEmail {
  subject: string;
  /** Small label above the title, e.g. "New booking request". */
  eyebrow: string;
  /** The main line, e.g. "Korean trial class". */
  title: string;
  /** Large line under the title, e.g. the date and time. */
  highlight?: string;
  /** Small pills next to the highlight, e.g. "At our Banepa office". */
  badges?: string[];
  rows: EmailRow[];
  actions?: EmailAction[];
  /** Short hint at the bottom of the card, e.g. what to do next. */
  footnote?: string;
  replyTo?: string;
}

const C = {
  ink: "#0E1B2B",
  muted: "#5B6573",
  line: "#E6E2D6",
  paper: "#F7F5EF",
  brand: "#2453A5",
  brandDark: "#173B7D",
  whatsapp: "#25D366",
};
const FONT = "font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";

function button(a: EmailAction): string {
  const style = a.style ?? "primary";
  const bg = style === "whatsapp" ? C.whatsapp : style === "primary" ? C.brand : "#FFFFFF";
  const color = style === "secondary" ? C.brand : "#FFFFFF";
  const border = style === "secondary" ? `border:2px solid ${C.brand};` : `border:2px solid ${bg};`;
  // Table-based "bulletproof" button: the colour sits on the cell, so Gmail and Outlook keep it.
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:0 8px 10px 0"><tr>
<td bgcolor="${bg}" style="border-radius:999px;${border}">
<a href="${escapeHtml(a.href)}" target="_blank" style="display:inline-block;padding:11px 20px;${FONT}font-size:14px;font-weight:700;line-height:18px;color:${color};text-decoration:none;border-radius:999px"><span style="color:${color}">${escapeHtml(a.label)}</span></a>
</td></tr></table>`;
}

export function renderEnquiryEmail(e: EnquiryEmail): { html: string; text: string } {
  const logo = `${siteConfig.url}/images/brand/logo-full-white.png`;

  const badges = (e.badges ?? [])
    .map(
      (b) =>
        `<span style="display:inline-block;margin:6px 6px 0 0;padding:4px 10px;border-radius:999px;background:#E8EEF9;color:${C.brandDark};${FONT}font-size:12px;font-weight:600">${escapeHtml(b)}</span>`
    )
    .join("");

  const rows = e.rows
    .map((r, i) => {
      const value = r.href
        ? `<a href="${escapeHtml(r.href)}" style="color:${C.brand};text-decoration:none;font-weight:600">${escapeHtml(r.value)}</a>`
        : escapeHtml(r.value);
      return `<tr>
<td style="padding:10px 14px;${i ? `border-top:1px solid ${C.line};` : ""}${FONT}font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:${C.muted};width:150px;vertical-align:top">${escapeHtml(r.label)}</td>
<td style="padding:10px 14px;${i ? `border-top:1px solid ${C.line};` : ""}${FONT}font-size:15px;color:${C.ink};vertical-align:top;white-space:pre-wrap">${value}</td>
</tr>`;
    })
    .join("");

  const actions = (e.actions ?? []).map(button).join("");

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(e.subject)}</title></head>
<body style="margin:0;padding:0;background:${C.paper}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.paper}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid ${C.line}">
  <tr><td bgcolor="${C.brand}" style="background:${C.brand};padding:18px 24px">
    <img src="${logo}" alt="${escapeHtml(siteConfig.name)}" width="170" style="display:block;width:170px;height:auto;border:0;color:#FFFFFF;${FONT}font-size:18px;font-weight:700">
  </td></tr>
  <tr><td style="padding:26px 24px 8px">
    <div style="${FONT}font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.brand}">${escapeHtml(e.eyebrow)}</div>
    <div style="margin-top:6px;${FONT}font-size:24px;line-height:30px;font-weight:700;color:${C.ink}">${escapeHtml(e.title)}</div>
    ${e.highlight ? `<div style="margin-top:6px;${FONT}font-size:17px;line-height:24px;color:${C.ink}">${escapeHtml(e.highlight)}</div>` : ""}
    ${badges ? `<div style="margin-top:4px">${badges}</div>` : ""}
  </td></tr>
  <tr><td style="padding:16px 24px 6px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${C.line};border-radius:12px;border-collapse:separate">${rows}</table>
  </td></tr>
  ${actions ? `<tr><td style="padding:16px 24px 6px">${actions}</td></tr>` : ""}
  ${e.footnote ? `<tr><td style="padding:6px 24px 22px;${FONT}font-size:13px;line-height:20px;color:${C.muted}">${escapeHtml(e.footnote)}</td></tr>` : `<tr><td style="padding:0 0 16px"></td></tr>`}
  <tr><td style="padding:14px 24px;border-top:1px solid ${C.line};background:#FBFAF6;${FONT}font-size:12px;line-height:18px;color:${C.muted}">
    Sent from the contact forms on <a href="${siteConfig.url}" style="color:${C.muted}">${siteConfig.url.replace("https://", "")}</a> · ${escapeHtml(siteConfig.address)}
  </td></tr>
</table>
</td></tr></table>
</body></html>`;

  const text = [
    e.eyebrow.toUpperCase(),
    e.title,
    e.highlight ?? "",
    ...(e.badges ?? []),
    "",
    ...e.rows.map((r) => `${r.label}: ${r.value}`),
    "",
    ...(e.actions ?? []).map((a) => `${a.label}: ${a.href}`),
    e.footnote ?? "",
  ]
    .filter((l, i, arr) => l !== "" || arr[i - 1] !== "")
    .join("\n");

  return { html, text };
}

/**
 * Email an enquiry to the office through Resend.
 * Without RESEND_API_KEY (local development) it logs the enquiry and reports success,
 * so forms stay usable while testing.
 */
export async function sendEnquiryEmail(e: EnquiryEmail): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      `RESEND_API_KEY is not set: "${e.subject}" was NOT emailed.`,
      Object.fromEntries(e.rows.map((r) => [r.label, r.value]))
    );
    return { ok: true };
  }

  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Discovery Pathway Website <website@discoverypathway.edu.np>";
  const { html, text } = renderEnquiryEmail(e);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], ...(e.replyTo ? { reply_to: e.replyTo } : {}), subject: e.subject, html, text }),
  });

  if (!res.ok) {
    console.error("Resend failed:", res.status, await res.text());
    return { ok: false };
  }
  return { ok: true };
}
