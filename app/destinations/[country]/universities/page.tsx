import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import KoreaUniversityExplorer from "@/components/destinations/KoreaUniversityExplorer";
import { getKoreaUniversities } from "@/lib/getKoreaUniversities";

// Only South Korea has a university directory so far. Add a country here
// (and its data) to publish another one.
const SUPPORTED = ["south-korea"] as const;

export const dynamicParams = false;
// Rebuild the page at most once an hour so changes in the Google Sheet show up.
export const revalidate = 3600;

export function generateStaticParams() {
  return SUPPORTED.map((country) => ({ country }));
}

const description =
  "Compare the South Korean universities we work with: tuition per semester, IELTS requirements, scholarships and current application dates.";

export const metadata: Metadata = {
  title: "South Korea Universities — Fees, Requirements & Scholarships",
  description,
  alternates: { canonical: "/destinations/south-korea/universities" },
  openGraph: {
    title: "South Korea Universities | Discovery Pathway",
    description,
  },
};

export default async function UniversitiesPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  if (!(SUPPORTED as readonly string[]).includes(country)) notFound();
  const { universities, fetchedAt } = await getKoreaUniversities();

  return (
    <>
      <div className="section-pad bg-paper">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Destinations", href: "/destinations" },
              { label: "South Korea", href: "/destinations/south-korea" },
              { label: "Universities" },
            ]}
          />
          <div className="mt-6 mb-10">
            <SectionHeading
              eyebrow="South Korea · Partner universities"
              title="Find the right Korean university."
              description="Fees per semester, entry requirements, scholarships and application rounds for every university we place students at. Filter by level, city, budget or your English score, see which are open for applications, then compare up to three side by side."
            />
          </div>
          <KoreaUniversityExplorer universities={universities} now={fetchedAt} />
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink-60">
            Tuition is shown in Korean won (₩) per semester, before scholarship unless marked otherwise. Scholarship
            figures are for the first semester unless stated. Universities update fees, requirements and dates each
            cycle, so talk to a counsellor to confirm the latest details before you apply.
          </p>
        </Container>
      </div>
      <section className="bg-brass py-14 sm:py-16">
        <Container className="flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-xl text-2xl text-paper sm:text-3xl">Not sure which university fits you?</h2>
          <p className="max-w-lg text-paper/80">
            Tell us your grades, IELTS score and budget. We&rsquo;ll shortlist the universities you can get into
            and the scholarships you qualify for.
          </p>
          <Link href="/contact" className="btn-secondary border-transparent bg-ink text-paper hover:bg-ink/85 hover:text-paper">
            Book a free Korea consultation <ArrowRight size={16} />
          </Link>
        </Container>
      </section>
    </>
  );
}
