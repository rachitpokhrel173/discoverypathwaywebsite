import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import EligibilityCheck from "@/components/tools/eligibility/EligibilityCheck";

export const metadata: Metadata = {
  title: "Free Study Abroad Eligibility Check",
  description:
    "Answer 8 quick questions (education, GPA, study gap, IELTS, budget) and see which countries fit you best, including South Korea and Japan, with the likely route, first-year cost and next steps. Free, from Discovery Pathway, Banepa.",
  alternates: { canonical: "/tools/eligibility" },
};

export default function EligibilityPage() {
  return (
    <div className="section-pad bg-paper">
      <Container>
        <Breadcrumbs items={[{ label: "Tools", href: "/destinations" }, { label: "Eligibility Check" }]} />
        <div className="mt-6">
          <SectionHeading
            eyebrow="Two-minute check"
            title="Where can you study abroad?"
            description="Eight quick questions. You'll see which countries fit your marks, English score and budget, the route we'd suggest, and what to do next."
          />
        </div>
        <div className="mt-12">
          <EligibilityCheck />
        </div>
      </Container>
    </div>
  );
}
