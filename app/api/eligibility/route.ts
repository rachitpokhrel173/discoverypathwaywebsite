import { NextRequest, NextResponse } from "next/server";
import { eligibilityLeadSchema } from "@/lib/validations";
import { sendEnquiryEmail } from "@/lib/email";
import { rateLimited } from "@/lib/rateLimit";
import { whatsappTo } from "@/lib/whatsapp";

// The eligibility check runs in the browser; this only forwards a student's result to
// the office when they ask for a counsellor to review it.
export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "unknown";
    if (rateLimited(`eligibility:${ip}`)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }
    const result = eligibilityLeadSchema.safeParse(await request.json());
    if (!result.success) {
      return NextResponse.json({ success: false, message: "Please enter your name and phone number." }, { status: 400 });
    }
    const { fullName, phone, summary } = result.data;
    const [answers = "", result_ = ""] = summary.split(/\n\s*\nResult:\n/);
    const tel = `tel:${phone.replace(/[^\d+]/g, "")}`;
    const sent = await sendEnquiryEmail({
      subject: `Eligibility check: ${fullName}`,
      eyebrow: "Eligibility check · counsellor review requested",
      title: fullName,
      highlight: result_.split("\n")[0] || undefined,
      rows: [
        { label: "Phone / WhatsApp", value: phone, href: tel },
        ...(result_ ? [{ label: "Result", value: result_ }] : []),
        { label: "Answers", value: answers || summary },
      ],
      actions: [
        {
          label: "Reply on WhatsApp",
          style: "whatsapp",
          href: whatsappTo(
            phone,
            `Namaste ${fullName.trim().split(/\s+/)[0]}! This is Discovery Pathway, Banepa. We've looked at your eligibility check and would love to talk you through your options. When suits you for a quick call?`
          ),
        },
        { label: "Call student", style: "primary", href: tel },
      ],
      footnote: "The student asked a counsellor to review this result. Please reply within one business day.",
    });
    if (!sent.ok) {
      return NextResponse.json(
        { success: false, message: "We couldn't send your result. Please WhatsApp us instead." },
        { status: 502 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Sent. A counsellor will call or WhatsApp you within one business day.",
    });
  } catch {
    return NextResponse.json({ success: false, message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
