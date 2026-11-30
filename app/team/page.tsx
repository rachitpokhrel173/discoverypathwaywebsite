import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import TeamRoster from "@/components/team/TeamRoster";
import { team } from "@/data/team";
import { siteConfig } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the founders, destination managers, instructors and coordinators at Discovery Pathway in Banepa who guide every student from consultation to visa approval.",
  alternates: { canonical: "/team" },
};

const countWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export default function TeamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": team.map((m) => ({
      "@type": "Person",
      "@id": `${siteConfig.url}/team#${m.id}`,
      name: m.name,
      jobTitle: m.role,
      description: m.bio,
      ...(m.photo ? { image: `${siteConfig.url}${m.photo}` } : {}),
      worksFor: { "@id": `${siteConfig.url}/#organization` },
    })),
  };

  const count = countWords[team.length] ?? String(team.length);

  return (
    <div className="section-pad bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container>
        <Breadcrumbs items={[{ label: "Team" }]} />
        <div className="mt-6 max-w-2xl">
          <SectionHeading
            eyebrow="Who you'll work with"
            title="One counselor, start to finish."
            description={`${count} people in Banepa who handle every visa file, test class, and admission form personally — not a call center. Click a profile to read their message.`}
          />
        </div>
        <div className="mt-12">
          <TeamRoster />
        </div>
      </Container>
    </div>
  );
}
