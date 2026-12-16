import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import BookingForm from "@/components/book/BookingForm";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { siteConfig } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Book a Free Counselling Session or Trial Class",
  description:
    "Book a free study abroad counselling session (in our Banepa office, by phone or video) or a free IELTS, PTE, Japanese or Korean trial class with Discovery Pathway. Pick a day and time online.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <div className="section-pad bg-paper">
      <Container>
        <Breadcrumbs items={[{ label: "Book a Session" }]} />
        <div className="mt-6">
          <SectionHeading
            eyebrow="Book online"
            title="Pick a time that suits you."
            description="Choose a free counselling session or a free trial class, then a day and time. We'll confirm by phone or WhatsApp."
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_300px]">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-pass bg-paper-dim" />}>
            <BookingForm />
          </Suspense>

          <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
            <div className="rounded-pass border border-ink/10 bg-paper-dim p-6">
              <p className="mono-label mb-4 text-ink-60">Good to know</p>
              <ul className="space-y-4 text-sm text-ink/80">
                <li className="flex gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-brass-dark" />
                  Open Sunday to Friday, 6 AM to 6 PM. Closed Saturday.
                </li>
                <li className="flex gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-brass-dark" />
                  {siteConfig.address}
                </li>
                <li className="flex gap-3">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-brass-dark" />
                  Counselling is always free. Bring your marksheets if you have them.
                </li>
              </ul>
            </div>
            <div className="rounded-pass border border-ink/10 p-6">
              <p className="text-sm text-ink/80">Prefer to just message us?</p>
              <WhatsAppButton variant="inline" className="mt-3 w-full" />
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
