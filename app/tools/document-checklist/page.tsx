import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import DocumentChecklist from "@/components/tools/DocumentChecklist";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Student Visa Document Checklist Generator",
  description:
    "Build your personal student visa document checklist for South Korea, Japan, Australia, the UK, Canada and 11 more countries, based on your course, sponsor, study gap and visa history. Tick off documents and download it as a PDF.",
  alternates: { canonical: "/tools/document-checklist" },
};

export default function DocumentChecklistPage() {
  const options = destinations.map(({ slug, name, countryCode, documentsRequired }) => ({
    slug,
    name,
    countryCode,
    documentsRequired,
  }));

  return (
    <div className="section-pad bg-paper print:py-0">
      <Container>
        <div className="print:hidden">
          <Breadcrumbs items={[{ label: "Tools", href: "/destinations" }, { label: "Document Checklist" }]} />
          <div className="mt-6">
            <SectionHeading
              eyebrow="Get your file ready"
              title="Your personal visa document checklist."
              description="Choose your country and situation. We'll list every document you're likely to need, from your SEE marksheet to the Ministry of Education NOC. Tick them off as you go and download it as a PDF."
            />
          </div>
        </div>
        <div className="mt-12 print:mt-0">
          <DocumentChecklist destinations={options} />
        </div>
      </Container>
    </div>
  );
}
