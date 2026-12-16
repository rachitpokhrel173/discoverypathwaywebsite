import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, FileBadge2, GraduationCap, Lock, MapPin, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { partnerUniversities } from "@/data/partnerUniversities";
import { siteConfig } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Partner Universities in South Korea: Gachon, Jeonju, Tongmyong, Far East, Gimhae & Seoul Christian",
  description:
    "Six South Korean universities have formally appointed Discovery Pathway in Banepa, Nepal to recruit Nepali students: Gachon University, Jeonju University, Tongmyong University, Far East University, Gimhae University and Seoul Christian University. See programs, entry requirements and appointment dates.",
  alternates: { canonical: "/partner-universities" },
};

const faqs = [
  {
    q: "Which Korean universities is Discovery Pathway an official agent for?",
    a: "Six: Gachon University (recognized recruitment agency, 2 years from October 28, 2026), Jeonju University (delegated agent, November 1, 2026 to October 30, 2028), Tongmyong University (official partner), Far East University (authorized recruitment partner, June 2026 to May 2029), Gimhae University (authorized representative for Nepal, March 2027 to March 2029) and Seoul Christian University (authorized recruitment agent, December 11, 2026 to December 10, 2027).",
  },
  {
    q: "Does applying through an authorized agent cost more?",
    a: "No. Applying through an authorized partner doesn't add a university fee. The benefit is a direct line to the university's admissions office and a file checked against that university's own requirements before it is sent.",
  },
  {
    q: "Can I apply to other Korean universities through Discovery Pathway too?",
    a: "Yes. Besides these six formal appointments we place students at many other Korean universities, including Dongeui, Silla, Busan University of Foreign Studies, Pukyong National University and Sungshin Women's University. See the full Korea university list for fees and intakes.",
  },
  {
    q: "Can I see the appointment letters?",
    a: "Yes. The Far East, Gimhae and Seoul Christian letters are published on the certificates page. The Gachon, Jeonju and Tongmyong documents are confidential, so we show them to students in person at our Banepa office.",
  },
  {
    q: "I don't have IELTS. Can I still go to Korea?",
    a: "Yes, through a Korean language program on a D-4 visa, such as Seoul Christian University's Korean Language Program. After building your Korean, you can move on to a degree on a D-2 visa.",
  },
];

export default function PartnerUniversitiesPage() {
  const jsonLd = [
    ...partnerUniversities.map((u) => ({
      "@context": "https://schema.org",
      "@type": "CollegeOrUniversity",
      name: u.name,
      address: { "@type": "PostalAddress", addressLocality: u.location, addressCountry: "KR" },
      ...(u.logo ? { logo: `${siteConfig.url}${u.logo}` } : {}),
    })),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <div className="section-pad bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container>
        <Breadcrumbs items={[{ label: "Destinations", href: "/destinations" }, { label: "South Korea", href: "/destinations/south-korea" }, { label: "Partner Universities" }]} />
        <div className="mt-6">
          <SectionHeading
            eyebrow="Official appointments · South Korea"
            title="Universities that chose us to represent them in Nepal."
            description={`${partnerUniversities.length} South Korean universities have formally appointed Discovery Pathway to recruit Nepali students. Every appointment is in writing. Some letters are public; confidential ones can be seen at our Banepa office.`}
          />
        </div>

        <div className="mt-12 space-y-8">
          {partnerUniversities.map((u) => (
            <article id={u.slug} key={u.slug} className="grid scroll-mt-28 gap-6 rounded-pass border border-ink/10 bg-paper p-6 shadow-stamp sm:p-8 lg:grid-cols-[1fr_260px]">
              <div>
                <div className="flex items-center gap-4">
                  {u.logo ? (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-ink/10 bg-white">
                      <Image src={u.logo} alt={`${u.name} logo`} fill sizes="56px" className="object-contain p-1.5" />
                    </div>
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-brass/10 font-display text-xl text-brass-dark">
                      {u.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl text-ink">{u.name}</h2>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-60">
                      <MapPin size={14} /> {u.location}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ink/80">{u.summary}</p>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-paper-dim p-4">
                    <dt className="mono-label flex items-center gap-1.5 text-ink-60"><ShieldCheck size={14} /> Our role</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{u.role}</dd>
                    {u.validity && <dd className="text-xs text-ink-60">{u.validity}</dd>}
                  </div>
                  <div className="rounded-lg bg-paper-dim p-4">
                    <dt className="mono-label flex items-center gap-1.5 text-ink-60"><GraduationCap size={14} /> Visa & entry</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{u.visa}</dd>
                    <dd className="text-xs text-ink-60">{u.entry}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <p className="mono-label mb-2 text-ink-60">Programs</p>
                  <ul className="flex flex-wrap gap-2">
                    {u.programs.map((p) => (
                      <li key={p} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink">{p}</li>
                    ))}
                  </ul>
                  <ul className="mt-3 space-y-1 text-xs text-ink-60">
                    {u.facts.map((f) => <li key={f}>· {f}</li>)}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/book?destination=south-korea&note=${encodeURIComponent(`Interested in ${u.name}`)}`} className="btn-primary">
                    <CalendarCheck size={18} /> Apply to {u.name.split(" ")[0]}
                  </Link>
                  {u.certificateImage ? (
                    <Link href="/certificates" className="btn-secondary">
                      <FileBadge2 size={18} /> See the appointment letter
                    </Link>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-60">
                      <Lock size={16} /> Appointment letter on file: ask to see it at our office
                    </span>
                  )}
                </div>
              </div>

              {u.certificateImage ? (
                <Link href="/certificates" className="group relative hidden aspect-[3/4] overflow-hidden rounded-lg border border-ink/10 bg-paper-dim lg:block">
                  <Image src={u.certificateImage} alt={`${u.name} appointment letter for Discovery Pathway`} fill sizes="260px" className="object-cover object-top transition-transform group-hover:scale-[1.03]" />
                </Link>
              ) : (
                <div className="hidden aspect-[3/4] flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-ink/15 bg-paper-dim p-6 text-center lg:flex">
                  <ShieldCheck size={36} className="text-brass" />
                  <p className="font-display text-lg text-ink">Official appointment</p>
                  <p className="text-xs leading-relaxed text-ink-60">
                    Issued by {u.name}. The document is confidential and can be viewed at our Banepa office.
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-2xl text-ink">Questions about our Korean partners</h2>
          <div className="mt-6 space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-ink/10 pb-5">
                <h3 className="text-base font-semibold text-ink">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/destinations/south-korea/universities" className="btn-secondary">All Korea universities & fees</Link>
            <WhatsAppButton variant="inline" label="Ask about a partner university" />
          </div>
        </section>
      </Container>
    </div>
  );
}
