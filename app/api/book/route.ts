import { NextRequest, NextResponse } from "next/server";
import { bookingSchema, sessionTypes, meetingModes } from "@/lib/validations";
import { isBookableDate, formatDateLong, formatTime12 } from "@/lib/booking";
import { sendEnquiryEmail } from "@/lib/email";
import { rateLimited } from "@/lib/rateLimit";
import { whatsappTo, reviewRequestMessage } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/utils";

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

    const sent = await sendEnquiryEmail({
      heading: "New booking request",
      subject: `Booking: ${session.short}, ${when}: ${data.fullName}`,
      replyTo: data.email || undefined,
      rows: [
        ["Booking", session.label],
        ["When", when],
        ["How", mode.label],
        ["Name", data.fullName],
        ["Phone / WhatsApp", data.phone],
        ["Email", data.email || "-"],
        ["Destination", data.destination || "-"],
        ["Note", data.note || "-"],
        ["Next step", "Confirm the slot with the student. After the session, send the review request."],
      ],
      links: [
        {
          label: "Confirm on WhatsApp",
          href: whatsappTo(
            data.phone,
            `Namaste ${data.fullName.trim().split(/\s+/)[0]}! This is Discovery Pathway, Banepa. Your ${session.label.toLowerCase()} on ${when} (${mode.label.toLowerCase()}) is confirmed. See you then!`
          ),
        },
        {
          label: "After the session: ask for a Google review",
          href: whatsappTo(
            data.phone,
            reviewRequestMessage(data.fullName, "Thank you for visiting Discovery Pathway.", siteConfig.googleReviewsUrl)
          ),
        },
      ],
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
