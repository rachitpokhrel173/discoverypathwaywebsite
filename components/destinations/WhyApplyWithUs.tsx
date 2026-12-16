import Link from "next/link";
import { ArrowRight, CalendarCheck, ShieldCheck } from "lucide-react";
import { Destination } from "@/types";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { getLocalProof } from "@/data/localProof";
import { siteConfig } from "@/lib/utils";

/** "Why apply for <country> through Discovery Pathway, Banepa": local, verifiable proof. */
export default function WhyApplyWithUs({ destination }: { destination: Destination }) {
  const { points } = getLocalProof(destination.slug, destination.name);

  return (
    <section className="section-pad border-t border-dashed border-ink/15 bg-paper">
      <Container>
        <SectionHeading
          eyebrow={`${destination.name} · from Banepa`}
          title={`Why apply for ${destination.name} through Discovery Pathway`}
          description={`${siteConfig.stats.visasApproved}+ visas approved at a ${siteConfig.stats.successRate}% success rate, from our office in Banepa, Kavrepalanchok. Here's what you get here that you'd have to prove elsewhere.`}
          className="mb-10"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="flex flex-col rounded-pass border border-ink/10 bg-paper-dim p-6">
              <ShieldCheck size={22} className="text-brass-dark" strokeWidth={1.8} />
              <h3 className="mt-3 text-lg text-ink">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-60">{p.text}</p>
              {p.href && (
                <Link href={p.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-dark hover:text-ink">
                  {p.linkLabel ?? "Learn more"} <ArrowRight size={14} />
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/book?destination=${destination.slug}&note=${encodeURIComponent(`Interested in ${destination.name}`)}`}
            className="btn-primary"
          >
            <CalendarCheck size={18} /> Book a free {destination.name} session
          </Link>
          <WhatsAppButton variant="inline" label={`Ask about ${destination.name} on WhatsApp`} />
        </div>
      </Container>
    </section>
  );
}
