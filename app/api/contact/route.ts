import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { siteConfig } from "@/lib/utils";
import { sendEnquiryEmail } from "@/lib/email";
import { rateLimited } from "@/lib/rateLimit";
import { whatsappTo } from "@/lib/whatsapp";
import { destinations } from "@/data/destinations";

const intakeLabels: Record<string, string> = {
  "next-3-months": "Within 3 months",
  "3-6-months": "In 3–6 months",
  "6-12-months": "In 6–12 months",
  exploring: "Just exploring",
};

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "unknown";

    if (rateLimited(`contact:${ip}`)) {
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

    const data = result.data;
    const dest = destinations.find((d) => d.slug === data.destination);
    const intake = intakeLabels[data.intake] ?? data.intake;
    const tel = `tel:${data.phone.replace(/[^\d+]/g, "")}`;
    const firstName = data.fullName.trim().split(/\s+/)[0];

    const sent = await sendEnquiryEmail({
      subject: `New consultation request: ${data.fullName}${dest ? ` (${dest.name})` : ""}`,
      eyebrow: "New consultation request",
      title: data.fullName,
      highlight: dest ? `Interested in ${dest.name}` : "Not sure which country yet",
      badges: [`Intake: ${intake}`],
      replyTo: data.email,
      rows: [
        { label: "Phone", value: data.phone, href: tel },
        { label: "Email", value: data.email, href: `mailto:${data.email}` },
        ...(dest ? [{ label: "Destination", value: dest.name, href: `${siteConfig.url}/destinations/${dest.slug}` }] : []),
        { label: "Intake", value: intake },
        ...(data.message ? [{ label: "Message", value: data.message }] : []),
      ],
      actions: [
        {
          label: "Reply on WhatsApp",
          style: "whatsapp",
          href: whatsappTo(
            data.phone,
            `Namaste ${firstName}! This is Discovery Pathway, Banepa. Thank you for your enquiry${dest ? ` about ${dest.name}` : ""}. When would be a good time for a free counselling session?`
          ),
        },
        { label: "Call", style: "primary", href: tel },
        { label: "Reply by email", style: "secondary", href: `mailto:${data.email}` },
      ],
      footnote: "We promised a reply within one business day.",
    });

    if (!sent.ok) {
      return NextResponse.json(
        { success: false, message: "We couldn't send your request. Please call or email us directly." },
        { status: 502 }
      );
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
