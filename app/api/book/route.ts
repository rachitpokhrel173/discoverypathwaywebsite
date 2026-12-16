import { NextRequest, NextResponse } from "next/server";
import { bookingSchema, sessionTypes, meetingModes } from "@/lib/validations";
import { isBookableDate, formatDateLong, formatTime12 } from "@/lib/booking";
import { sendEnquiryEmail } from "@/lib/email";
import { rateLimited } from "@/lib/rateLimit";
import { whatsappTo, reviewRequestMessage } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/utils";
import { destinations } from "@/data/destinations";

function destinationLabel(slug: string | undefined) {
  if (!slug || slug === "not-sure") return null;
  return destinations.find((d) => d.slug === slug) ?? null;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "unknown";
    if (rateLimited(`book:${ip}`)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const result = bookingSchema.safeParse(await request.json());
    if (!result.success) {
      return NextResponse.json(
        { success: false, message: "Please check the form for errors.", errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const data = result.data;
    if (!isBookableDate(data.date)) {
      return NextResponse.json(
        { success: false, message: "That date isn't available. Please pick another day (we're closed on Saturdays)." },
        { status: 400 }
      );
    }

    const session = sessionTypes.find((s) => s.value === data.sessionType)!;
    const mode = meetingModes.find((m) => m.value === data.mode)!;
    const when = `${formatDateLong(data.date)}, ${formatTime12(data.time)} (Nepal time)`;
    const dest = destinationLabel(data.destination);
    const firstName = data.fullName.trim().split(/\s+/)[0];

    const sent = await sendEnquiryEmail({
      subject: `Booking: ${session.short}, ${formatDateLong(data.date)} ${formatTime12(data.time)}, ${data.fullName}`,
      eyebrow: "New booking request",
      title: session.label,
      highlight: `${formatDateLong(data.date)} · ${formatTime12(data.time)} Nepal time`,
      badges: [mode.label, `${session.minutes} minutes`, ...(dest ? [dest.name] : [])],
      replyTo: data.email || undefined,
      rows: [
        { label: "Student", value: data.fullName },
        { label: "Phone / WhatsApp", value: data.phone, href: `tel:${data.phone.replace(/[^\d+]/g, "")}` },
        ...(data.email ? [{ label: "Email", value: data.email, href: `mailto:${data.email}` }] : []),
        ...(dest ? [{ label: "Destination", value: dest.name, href: `${siteConfig.url}/destinations/${dest.slug}` }] : []),
        ...(data.note ? [{ label: "Note", value: data.note }] : []),
      ],
      actions: [
        {
          label: "Confirm on WhatsApp",
          style: "whatsapp",
          href: whatsappTo(
            data.phone,
            `Namaste ${firstName}! This is Discovery Pathway, Banepa. Your ${session.label.toLowerCase()} on ${when} (${mode.label.toLowerCase()}) is confirmed. See you then!`
          ),
        },
        { label: "Call student", style: "primary", href: `tel:${data.phone.replace(/[^\d+]/g, "")}` },
        {
          label: "After the session: ask for a review",
          style: "secondary",
          href: whatsappTo(
            data.phone,
            reviewRequestMessage(data.fullName, "Thank you for visiting Discovery Pathway.", siteConfig.googleReviewsUrl)
          ),
        },
      ],
      footnote: "Next step: confirm this slot with the student. After the session, send the review request.",
    });

    if (!sent.ok) {
      return NextResponse.json(
        { success: false, message: "We couldn't send your booking. Please call or WhatsApp us directly." },
        { status: 502 }
      );
    }
    return NextResponse.json({ success: true, message: "Booking request received." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again or contact us directly." },
      { status: 500 }
    );
  }
}
