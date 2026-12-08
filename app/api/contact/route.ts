import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { siteConfig } from "@/lib/utils";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

// Simple in-memory rate limiting (per-instance; for production scale, replace with a durable store)
const submissionLog = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (submissionLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  submissionLog.set(ip, timestamps);
  return timestamps.length >= RATE_LIMIT_MAX;
}

function recordSubmission(ip: string) {
  const timestamps = submissionLog.get(ip) ?? [];
  timestamps.push(Date.now());
  submissionLog.set(ip, timestamps);
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the form for errors.",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    recordSubmission(ip);

    const data = result.data;
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      // Not configured yet (e.g. local development): keep the form usable but log loudly.
      console.warn("RESEND_API_KEY is not set: contact form submission was NOT emailed.", {
        ...data,
        submittedAt: new Date().toISOString(),
      });
    } else {
      const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
      const from = process.env.CONTACT_FROM_EMAIL ?? "Discovery Pathway Website <website@discoverypathway.edu.np>";
      const rows: [string, string][] = [
        ["Name", data.fullName],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Destination", data.destination],
        ["Intake", data.intake],
        ["Message", data.message || "-"],
      ];
      const html =
        `<h2>New consultation request</h2><table cellpadding="6" style="border-collapse:collapse">` +
        rows
          .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
          .join("") +
        `</table>`;
      const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: data.email,
          subject: `New consultation request: ${data.fullName}`,
          html,
          text,
        }),
      });

      if (!res.ok) {
        console.error("Resend failed:", res.status, await res.text());
        return NextResponse.json(
          { success: false, message: "We couldn't send your request. Please call or email us directly." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Thanks — we've received your request and will reach out within one business day.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again or contact us directly." },
      { status: 500 }
    );
  }
}
