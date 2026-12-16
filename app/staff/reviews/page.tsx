import type { Metadata } from "next";
import Image from "next/image";
import QRCode from "qrcode";
import { Star } from "lucide-react";
import Container from "@/components/ui/Container";
import ReviewRequest, { PrintPosterButton } from "@/components/staff/ReviewRequest";
import { siteConfig } from "@/lib/utils";

// Staff-only tools: not linked from the site and kept out of search results.
export const metadata: Metadata = {
  title: "Google Review Tools (Staff)",
  robots: { index: false, follow: false },
};

export default async function StaffReviewsPage() {
  const reviewUrl = siteConfig.googleReviewsUrl;
  const qrSvg = await QRCode.toString(reviewUrl, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#0E1B2B", light: "#FFFFFF" },
  });

  return (
    <div className="section-pad bg-paper print:bg-white print:py-0">
      <Container className="max-w-4xl">
        <div className="mb-10 print:hidden">
          <p className="mono-label text-brass-dark">Staff tools · not public</p>
          <h1 className="mt-2 text-3xl text-ink">Get more Google reviews</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-60">
            Print the poster for reception and classrooms, and send a WhatsApp request after every visa approval,
            offer letter or finished class. Aim for a few new reviews every week, and never offer gifts or money for reviews.
          </p>
          <div className="mt-5">
            <PrintPosterButton />
          </div>
        </div>

        {/* A4 poster: the only thing that prints */}
        <section className="mx-auto flex max-w-[560px] flex-col items-center rounded-pass border-2 border-ink/10 bg-white px-10 py-12 text-center shadow-stamp print:max-w-none print:border-0 print:shadow-none">
          <Image src="/images/brand/logo-full-color.png" alt={siteConfig.name} width={220} height={60} className="h-auto w-[220px]" />
          <div className="mt-8 flex gap-1 text-[#F5B301]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={30} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">Did we help you?</h2>
          <p className="mt-2 text-lg text-ink/80">Leave us a Google review. It takes one minute.</p>
          <p className="mt-1 text-base text-ink-60">हामीलाई Google मा रिभ्यु दिनुहोस्।</p>
          <div className="mt-8 w-[260px] rounded-lg border border-ink/10 p-3" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <p className="mt-4 font-mono text-xs uppercase tracking-stamp text-ink-60">Scan with your phone camera</p>
          <p className="mt-8 text-sm text-ink/70">
            Your review helps other students in Kavre find honest guidance.
          </p>
          <p className="mt-6 text-xs text-ink-60">
            {siteConfig.name} · {siteConfig.address} · {siteConfig.phone}
          </p>
        </section>

        <div className="mt-12 print:hidden">
          <ReviewRequest reviewUrl={reviewUrl} />
        </div>
      </Container>
    </div>
  );
}
