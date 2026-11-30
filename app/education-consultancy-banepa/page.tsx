import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Clock, ShieldCheck, GraduationCap, BookOpen, FileCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { siteConfig } from "@/lib/utils";

const PATH = "/education-consultancy-banepa";

export const metadata: Metadata = {
  title: "Education Consultancy in Banepa — Government & ECAN Registered",
  description: `Looking for a study abroad consultancy in Banepa? ${siteConfig.name} is a government-registered, ECAN-member education consultancy at ${siteConfig.address}, helping students apply to South Korea, Japan, Australia, the UK, Canada, the USA, Germany and Finland.`,
  alternates: { canonical: PATH },
  openGraph: {
    title: `Education Consultancy in Banepa | ${siteConfig.name}`,
    url: PATH,
  },
};

const faqs = [
  {
    question: "Which is a good education consultancy in Banepa?",
    answer: `${siteConfig.name} is an education consultancy based in Banepa-8, Kavrepalanchok. It is registered with the Bagmati Province Government, is a member of ECAN (Education Consultancy Association of Nepal) and KECAN, is an authorised British Council IELTS registration centre, and is recognised by IDP as its top-performing IELTS partner for Banepa. When comparing consultancies, check registration certificates, ECAN membership, and whether the consultancy tells you honestly about your chances.`,
  },
  {
    question: `Where is ${siteConfig.name} located in Banepa?`,
    answer: `The office is at ${siteConfig.address}. It is open Sunday to Friday, 10:00 AM to 5:00 PM. Phone: ${siteConfig.phone}.`,
  },
  {
    question: `Which countries does ${siteConfig.name} help students go to?`,
    answer:
      "South Korea (D-2 and D-4 visas), Japan, Australia (Subclass 500), the United Kingdom, Canada, the USA, Germany and Finland. The consultancy is an authorised recruitment partner of Far East University and an authorised representative of Gimhae University in South Korea.",
  },
  {
    question: "Are there IELTS and language classes in Banepa?",
    answer: `Yes. ${siteConfig.name} runs IELTS and PTE preparation and Japanese language classes from its Banepa office, and students can register for the British Council IELTS test there.`,
  },
  {
    question: "Do I need to go to Kathmandu to apply for a student visa?",
    answer:
      "No. Counselling, test preparation, document processing, university applications and visa filing are all handled from the Banepa office, so students from Banepa, Dhulikhel, Panauti and the rest of Kavrepalanchok do not need to travel to Kathmandu for each step.",
  },
  {
    question: "Is the first consultation free?",
    answer:
      "Yes. The first consultation is free. A counsellor reviews your academic background, budget and goals and suggests realistic country and university options.",
  },
];

const services = [
  { icon: GraduationCap, title: "University & course selection", text: "Shortlists matched to your grades, budget and goals across 8 countries." },
  { icon: BookOpen, title: "IELTS, PTE & Japanese classes", text: "Taught in-house in Banepa. British Council IELTS registration on site." },
  { icon: FileCheck, title: "Documents & visa filing", text: "Admission forms, financial documents, SOPs and visa applications prepared in one place." },
  { icon: ShieldCheck, title: "Honest disclosure", text: "Previous visa refusals are declared and addressed, never hidden." },
];

export default function BanepaConsultancyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-ink pb-14 pt-8 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ label: "Education Consultancy in Banepa" }]} />
          <div className="mt-6 max-w-3xl">
            <span className="mono-label mb-4 inline-block text-brass-light">Banepa · Kavrepalanchok</span>
            <h1 className="text-4xl text-paper sm:text-5xl">
              Education consultancy in Banepa for students going abroad
            </h1>
            <p className="mt-5 text-base leading-relaxed text-paper/70 sm:text-lg">
              {siteConfig.name} is a government-registered, ECAN-member study abroad consultancy on
              Tindobato Margh, Banepa-8. We help students from Banepa, Dhulikhel, Panauti and across
              Kavrepalanchok apply to universities in South Korea, Japan, Australia, the UK, Canada, the
              USA, Germany and Finland, without needing to travel to Kathmandu.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Book Free Consultation <ArrowRight size={16} />
              </Link>
              <a href={`tel:${siteConfig.phone}`} className="btn-ghost-inverse">
                <Phone size={16} /> {siteConfig.phone}
              </a>
            </div>
          </div>
        </Container>
      </div>

      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading
            eyebrow="Why students in Banepa choose us"
            title="Registered, accredited, and local"
            className="mb-8"
          />
          <ul className="grid max-w-4xl gap-3 text-sm leading-relaxed text-ink-60 sm:text-base">
            <li>• Registered with the Bagmati Province Government.</li>
            <li>• Member of ECAN (Education Consultancy Association of Nepal) and KECAN.</li>
            <li>• Authorised British Council IELTS registration centre.</li>
            <li>• IDP IELTS top-performing partner for Banepa.</li>
            <li>• Authorised recruitment partner of Far East University and authorised representative of Gimhae University, South Korea.</li>
            <li>• {siteConfig.stats.successRate}% visa success rate and {siteConfig.stats.universityPartners}+ university partnerships.</li>
            <li>• Counsellors trained by TITI (Training Institute for Technical Instruction).</li>
          </ul>
          <p className="mt-6 text-sm text-ink-60">
            See the documents yourself on our{" "}
            <Link href="/certificates" className="underline text-brass-dark hover:text-ink">certificates page</Link>.
          </p>
        </Container>
      </section>

      <section className="section-pad bg-paper-dim">
        <Container>
          <SectionHeading eyebrow="Services" title="Everything under one roof in Banepa" className="mb-10" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-pass border border-ink/10 bg-paper p-6">
                <Icon size={24} className="text-brass-dark" />
                <h2 className="mt-3 text-lg text-ink">{title}</h2>
                <p className="mt-2 text-sm text-ink-60">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-60">
            Destination guides:{" "}
            <Link href="/destinations/south-korea" className="underline text-brass-dark">South Korea</Link>,{" "}
            <Link href="/destinations/japan" className="underline text-brass-dark">Japan</Link>,{" "}
            <Link href="/destinations/australia" className="underline text-brass-dark">Australia</Link>,{" "}
            <Link href="/destinations/united-kingdom" className="underline text-brass-dark">UK</Link>,{" "}
            <Link href="/destinations/canada" className="underline text-brass-dark">Canada</Link>,{" "}
            <Link href="/destinations/usa" className="underline text-brass-dark">USA</Link>,{" "}
            <Link href="/destinations/germany" className="underline text-brass-dark">Germany</Link>,{" "}
            <Link href="/destinations/finland" className="underline text-brass-dark">Finland</Link>.
          </p>
        </Container>
      </section>

      <section className="section-pad bg-paper">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Visit us" title="Find our Banepa office" />
            <div className="mt-6 space-y-4 text-sm text-ink-60 sm:text-base">
              <p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brass-dark" /> {siteConfig.address}</p>
              <p className="flex items-start gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-brass-dark" /> Sunday–Friday, 10:00 AM – 5:00 PM</p>
              <p className="flex items-start gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-brass-dark" /> <a href={`tel:${siteConfig.phone}`} className="hover:text-brass-dark">{siteConfig.phone}</a></p>
            </div>
          </div>
          <iframe
            title={`${siteConfig.name} office location in Banepa`}
            src="https://www.google.com/maps?q=27.630841,85.5190126&output=embed"
            className="h-72 w-full rounded-pass border border-ink/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Container>
      </section>

      <section className="section-pad bg-paper-dim">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions students in Banepa ask us" className="mb-8" />
          <div className="max-w-3xl space-y-6">
            {faqs.map((f) => (
              <div key={f.question}>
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
