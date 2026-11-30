import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeCheck, CheckCircle2, Gift, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { classes, formatNpr } from "@/data/classes";
import { team } from "@/data/team";
import { siteConfig } from "@/lib/utils";

export const metadata: Metadata = {
  title: "IELTS, PTE, Japanese & Korean Classes in Banepa — Fees",
  description:
    "IELTS (Rs. 7,000), PTE (Rs. 6,000), Japanese (Rs. 10,000) and Korean (Rs. 10,000) classes at Discovery Pathway, Banepa. Completely free for students who apply abroad through Discovery Pathway.",
  alternates: { canonical: "/classes" },
};

const faqs = [
  {
    question: "How much do the classes cost?",
    answer:
      "IELTS is Rs. 7,000, PTE is Rs. 6,000, Japanese is Rs. 10,000 and Korean is Rs. 10,000, each for the whole course. If you study abroad and apply through Discovery Pathway, the class is completely free.",
  },
  {
    question: "How do I get the class for free?",
    answer:
      "Join the class and apply for your university and visa through Discovery Pathway. Students who apply through us do not pay the class fee at all.",
  },
  {
    question: "Where are the classes held?",
    answer: `At our office: ${siteConfig.address}. The office is open Sunday to Friday, 6:00 AM to 6:00 PM.`,
  },
  {
    question: "How do I join?",
    answer: `Call ${siteConfig.phone}, message us on WhatsApp, or book a free consultation online. We'll tell you the next batch start date and timing.`,
  },
];

export default function ClassesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...classes.map((c) => ({
        "@type": "Course",
        "@id": `${siteConfig.url}/classes#${c.id}`,
        name: `${c.name} in Banepa`,
        description: c.tagline,
        provider: { "@id": `${siteConfig.url}/#organization` },
        offers: {
          "@type": "Offer",
          price: c.fee,
          priceCurrency: "NPR",
          category: "Full course",
          description: "Free for students who apply abroad through Discovery Pathway.",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Onsite",
          location: { "@type": "Place", name: siteConfig.name, address: siteConfig.address },
        },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-ink pb-14 pt-8 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ label: "Classes" }]} />
          <div className="mt-6 max-w-3xl">
            <span className="mono-label mb-4 inline-block text-brass-light">Language & test preparation · Banepa</span>
            <h1 className="text-4xl text-paper sm:text-5xl">IELTS, PTE, Japanese and Korean classes</h1>
            <p className="mt-5 text-base leading-relaxed text-paper/70 sm:text-lg">
              Taught in our Banepa office by the same team that handles your application, so your test
              score and your visa file are planned together.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-pass border border-sky/30 bg-sky/10 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky text-ink">
              <Gift size={26} />
            </div>
            <div>
              <p className="font-display text-2xl text-paper">Completely free when you apply through us.</p>
              <p className="mt-1 text-sm leading-relaxed text-paper/70 sm:text-base">
                If you study abroad and apply through Discovery Pathway, you don&rsquo;t pay any class fee.
                Not a discount: the whole class is free.
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* Quick price strip */}
      <section className="border-b border-ink/10 bg-paper">
        <Container className="grid grid-cols-2 divide-ink/10 sm:grid-cols-4 sm:divide-x">
          {classes.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="group px-4 py-6 text-center transition-colors hover:bg-paper-dim">
              <p className="mono-label text-ink-60">{c.short}</p>
              <p className="mt-1 font-display text-2xl text-ink">{formatNpr(c.fee)}</p>
              <p className="mt-1 text-xs font-medium text-route">Free if you apply with us</p>
            </a>
          ))}
        </Container>
      </section>

      {/* Class details */}
      <section className="section-pad bg-paper">
        <Container className="space-y-8">
          {classes.map((c) => {
            const instructors = (c.instructorIds ?? []).map((id) => team.find((m) => m.id === id)).filter((m) => m !== undefined);
            return (
              <article
                key={c.id}
                id={c.id}
                className="scroll-mt-28 grid overflow-hidden rounded-pass border border-ink/10 bg-paper shadow-stamp lg:grid-cols-[1.4fr_1fr]"
              >
                <div className="p-6 sm:p-8">
                  <span className="mono-label text-brass-dark">{c.short}</span>
                  <h2 className="mt-2 text-3xl text-ink">{c.name}</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-60">{c.tagline}</p>

                  <p className="mono-label mt-7 text-ink-60">What you&rsquo;ll learn</p>
                  <ul className="mt-3 space-y-2.5">
                    {c.covers.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink sm:text-[15px]">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-route" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mono-label mt-7 text-ink-60">Who it&rsquo;s for</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-60 sm:text-[15px]">{c.forWho}</p>

                  {instructors.length > 0 && (
                    <div className="mt-7">
                      <p className="mono-label text-ink-60">Taught by</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {instructors.map((instructor) => (
                          <Link
                            key={instructor.id}
                            href={`/team#${instructor.id}`}
                            className="inline-flex items-center gap-3 rounded-full border border-ink/10 py-1.5 pl-1.5 pr-4 transition-colors hover:border-ink/30"
                          >
                            {instructor.photo && (
                              <span className="relative h-9 w-9 overflow-hidden rounded-full">
                                <Image src={instructor.photo} alt={instructor.name} fill sizes="36px" className="object-cover object-top" />
                              </span>
                            )}
                            <span className="text-sm">
                              <span className="block font-medium text-ink">{instructor.name}</span>
                              <span className="block text-xs text-ink-60">{instructor.role}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <aside className="flex flex-col justify-between gap-6 bg-ink p-6 text-paper sm:p-8">
                  <div>
                    <p className="mono-label text-paper/60">Course fee (whole class)</p>
                    <p className="mt-2 font-display text-5xl text-paper">{formatNpr(c.fee)}</p>
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-route/25 p-4">
                      <BadgeCheck size={20} className="mt-0.5 shrink-0 text-route-light" />
                      <p className="text-sm leading-relaxed text-paper/90">
                        <span className="font-semibold text-paper">Free</span> if you study abroad and apply through
                        Discovery Pathway.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Link href="/contact" className="btn-primary w-full justify-center">
                      Join the next batch <ArrowRight size={16} />
                    </Link>
                    <Link
                      href={`/classes/${c.id}`}
                      className="btn-secondary w-full justify-center border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      {c.id === "korean" ? "Korean basics guide" : `Full ${c.short} score guide`}
                    </Link>
                    {c.relatedHref && (
                      <Link
                        href={c.relatedHref}
                        className="block text-center text-sm text-paper/70 underline-offset-2 hover:text-paper hover:underline"
                      >
                        {c.relatedLabel} →
                      </Link>
                    )}
                  </div>
                </aside>
              </article>
            );
          })}
        </Container>
      </section>

      {/* How the free offer works */}
      <section className="section-pad bg-paper-dim">
        <Container>
          <SectionHeading eyebrow="How it works" title="Three steps to a free class" className="mb-10" />
          <ol className="grid gap-6 sm:grid-cols-3">
            {[
              { n: "01", t: "Book a free consultation", d: "We look at your goals and tell you which test or language you need." },
              { n: "02", t: "Join the class", d: "Study IELTS, PTE, Japanese or Korean at our Banepa office." },
              { n: "03", t: "Apply through us, pay nothing", d: "Apply for your university and visa through Discovery Pathway and the class fee is waived." },
            ].map((s) => (
              <li key={s.n} className="rounded-pass border border-ink/10 bg-paper p-6">
                <span className="font-mono text-sm text-brass-dark">{s.n}</span>
                <h3 className="mt-2 text-xl text-ink">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-60">{s.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-paper">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions about our classes" />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={`tel:${siteConfig.phone}`} className="btn-secondary">
                <Phone size={16} /> {siteConfig.phone}
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Namaste, I would like to know about the next class batch at Discovery Pathway.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle size={16} /> WhatsApp us
              </a>
            </div>
          </div>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.question} className="border-b border-ink/10 pb-6 last:border-0">
                <h3 className="text-lg text-ink">{f.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-60 sm:text-base">{f.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
