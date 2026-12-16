import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  FileCheck,
  Landmark,
  Users,
  Award,
  Building2,
  TrendingUp,
  BadgeCheck,
  HelpCircle,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { siteConfig } from "@/lib/utils";

const PATH = "/education-consultancy-banepa";

export const metadata: Metadata = {
  title: "Education Consultancy in Banepa — Government & ECAN Registered",
  description: `Looking for a study abroad consultancy in Banepa? ${siteConfig.name} is a government-registered, ECAN-member education consultancy at ${siteConfig.address}, helping students apply to South Korea, Japan, Australia, the UK, Canada, the USA, Germany, Finland, New Zealand, Ireland, France, the Netherlands, Sweden, Denmark, Malta and Cyprus.`,
  alternates: { canonical: PATH },
  openGraph: {
    title: `Education Consultancy in Banepa | ${siteConfig.name}`,
    url: PATH,
  },
};

const faqs = [
  {
    question: "Which is the best education consultancy in Banepa?",
    answer: `${siteConfig.name} is an education consultancy based in Banepa-8, Kavrepalanchok. It is registered with the Bagmati Province Government, is a member of ECAN (Education Consultancy Association of Nepal) and KECAN, is an authorised British Council IELTS registration centre, is recognised by IDP as its top-performing IELTS partner for Banepa, and is the authorised agent of six South Korean universities (Gachon, Jeonju, Tongmyong, Far East, Gimhae and Seoul Christian), with 849+ visas approved at a 97.9% success rate. When comparing consultancies, check registration certificates, ECAN membership, and whether the consultancy tells you honestly about your chances.`,
  },
  {
    question: `Where is ${siteConfig.name} located in Banepa?`,
    answer: `The office is at ${siteConfig.address}. It is open Sunday to Friday, 6:00 AM to 6:00 PM. Phone: ${siteConfig.phone}.`,
  },
  {
    question: `Which countries does ${siteConfig.name} help students go to?`,
    answer:
      "South Korea (D-2 and D-4 visas), Japan, Australia (Subclass 500), the United Kingdom, Canada, the USA, Germany, Finland, New Zealand, Ireland, France, the Netherlands, Sweden, Denmark, Malta and Cyprus. The consultancy is an authorised recruitment partner of Far East University and an authorised representative of Gimhae University in South Korea, and is also appointed by Gachon University, Jeonju University, Tongmyong University and Seoul Christian University.",
  },
  {
    question: "Are there IELTS and language classes in Banepa?",
    answer: `Yes. ${siteConfig.name} runs IELTS and PTE preparation and Japanese language classes from its Banepa office, and students can register for the British Council IELTS test there.`,
  },
  {
    question: "Do I need to go to Kathmandu to apply for a student visa?",
    answer:
      "No. Counselling, test preparation, document processing, university applications and visa filing are all handled from the Banepa office, so students from Banepa, Dhulikhel, Panauti and the rest of Kavrepalanchok do not need to travel to Kathmandu for each step. We also work with students from every other part of Nepal.",
  },
  {
    question: "Do you only help students from Banepa and Kavrepalanchok?",
    answer: `No. ${siteConfig.name} helps students from all over Nepal. Our office is in Banepa, but students come to us from across the country.`,
  },
  {
    question: "Are consultations free?",
    answer:
      "Yes. Every consultation is free, not just the first one, so you can come back as often as you need. A counsellor reviews your academic background, budget and goals and suggests realistic country and university options.",
  },
];

const services = [
  { icon: GraduationCap, title: "University & course selection", text: "Shortlists matched to your grades, budget and goals across 16+ countries." },
  { icon: BookOpen, title: "IELTS, PTE, Japanese & Korean classes", text: "Taught in-house in Banepa, and free if you apply through us. British Council IELTS registration on site." },
  { icon: FileCheck, title: "Documents & visa filing", text: "Admission forms, financial documents, SOPs and visa applications prepared in one place." },
  { icon: ShieldCheck, title: "Honest disclosure", text: "Previous visa refusals are declared and addressed, never hidden." },
];

const credentials = [
  { icon: Landmark, title: "Government registered", text: "Registered with the Bagmati Province Government." },
  { icon: Users, title: "ECAN & KECAN member", text: "Member of the Education Consultancy Association of Nepal and KECAN." },
  { icon: Award, title: "British Council IELTS centre", text: "Authorised British Council IELTS registration centre." },
  { icon: BadgeCheck, title: "IDP top performer", text: "IDP IELTS top-performing partner for Banepa." },
  {
    icon: Building2,
    title: "Korean university partner",
    text: "Authorised agent of six Korean universities: Gachon, Jeonju, Tongmyong, Far East, Gimhae and Seoul Christian.",
  },
  {
    icon: TrendingUp,
    title: "Track record",
    text: `${siteConfig.stats.successRate}% visa success rate and ${siteConfig.stats.universityPartners}+ university partnerships.`,
  },
  { icon: GraduationCap, title: "TITI-trained counsellors", text: "Counsellors trained by the Training Institute for Technical Instruction." },
  { icon: ShieldCheck, title: "Documents you can check", text: "Every registration and partnership certificate is published on our site." },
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
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] xl:gap-16">
          <div>
            <span className="mono-label mb-4 inline-block text-brass-light">Banepa · Kavrepalanchok</span>
            <h1 className="text-4xl text-paper sm:text-5xl">
              Education consultancy in Banepa for students going abroad
            </h1>
            <p className="mt-5 text-base leading-relaxed text-paper/70 sm:text-lg">
              {siteConfig.name} is a government-registered, ECAN-member study abroad consultancy on
              Tindobato Margh, Banepa-8. We help students from all over Nepal apply to universities in South Korea, Japan,
              Australia, the UK, Canada, the USA, Germany, Finland, New Zealand, Ireland, France, the Netherlands, Sweden, Denmark, Malta and Cyprus. Students from Banepa, Dhulikhel,
              Panauti and across Kavrepalanchok can do every step locally, without travelling to Kathmandu.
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

          <aside className="rounded-pass border border-paper/15 bg-ink-soft p-6 sm:p-8">
            <p className="mono-label text-brass-light">At a glance</p>
            <dl className="mt-5 grid grid-cols-2 gap-4">
              {[
                { value: `${siteConfig.stats.successRate}%`, label: "Visa success rate" },
                { value: `${siteConfig.stats.universityPartners}+`, label: "University partners" },
                { value: "16+", label: "Study destinations" },
                { value: "Free", label: "Every consultation" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-paper/5 p-4">
                  <dt className="text-xs text-paper/60">{s.label}</dt>
                  <dd className="mt-1 font-display text-2xl text-paper sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 space-y-3 border-t border-paper/10 pt-5 text-sm text-paper/75">
              <p className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-brass-light" /> {siteConfig.address}</p>
              <p className="flex items-start gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-brass-light" /> Sunday–Friday, 6:00 AM – 6:00 PM</p>
            </div>
          </aside>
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
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-pass border border-ink/10 bg-paper-dim/50 p-6 transition-shadow hover:shadow-stamp">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brass/10">
                  <Icon size={20} className="text-brass-dark" />
                </div>
                <h3 className="mt-4 font-body text-base font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-60">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-60">
            See the documents yourself on our{" "}
            <Link href="/certificates" className="underline text-brass-dark hover:text-ink">certificates page</Link>, verify our membership on the{" "}
            <a href={siteConfig.ecanProfileUrl} target="_blank" rel="noopener noreferrer" className="underline text-brass-dark hover:text-ink">
              ECAN member directory
            </a>
            , or read{" "}
            <Link href="/resources/best-education-consultancy-in-banepa" className="underline text-brass-dark hover:text-ink">
              why Discovery Pathway is the best consultancy in Banepa
            </Link>
            .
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
              <p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brass-dark" /> <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brass-dark">{siteConfig.address} <span className="whitespace-nowrap font-medium text-brass-dark">· Get directions →</span></a></p>
              <p className="flex items-start gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-brass-dark" /> Sunday–Friday, 6:00 AM – 6:00 PM</p>
              <p className="flex items-start gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-brass-dark" /> <a href={`tel:${siteConfig.phone}`} className="hover:text-brass-dark">{siteConfig.phone}</a></p>
            </div>
          </div>
          <iframe
            title={`${siteConfig.name} office location in Banepa`}
            src={siteConfig.mapEmbedUrl}
            className="h-80 w-full rounded-pass border border-ink/10 lg:h-full lg:min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Container>
      </section>

      <section className="section-pad bg-paper-dim">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions students in Banepa ask us" className="mb-8" />
          <div className="grid gap-5 lg:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-pass border border-ink/10 bg-paper p-6 sm:p-7">
                <h3 className="flex items-start gap-3 text-lg leading-snug text-ink">
                  <HelpCircle size={20} className="mt-0.5 shrink-0 text-brass-dark" />
                  {f.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-60 sm:text-base">{f.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
