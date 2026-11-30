import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import IeltsMockTest from "@/components/tools/ielts/IeltsMockTest";

export const metadata: Metadata = {
  title: "Free IELTS Mock Test: Listening, Reading, Writing & Speaking",
  description:
    "Take a full, timed IELTS Academic mock test online: Listening with audio, three Reading passages, Writing Tasks 1 and 2, and a spoken Speaking test, with band scores and examiner-style feedback. Free, no sign-up.",
  alternates: { canonical: "/ielts-practice" },
};

export default function IeltsPracticePage() {
  return (
    <div className="section-pad bg-paper">
      <Container>
        <Breadcrumbs items={[{ label: "Classes", href: "/classes" }, { label: "IELTS Mock Test" }]} />
        <div className="mt-6">
          <SectionHeading
            eyebrow="Free IELTS mock test"
            title="Find out your band before test day."
            description="A complete IELTS Academic test: Listening, Reading, Writing and Speaking, with real timings. Get a band for every section and feedback on what to improve. Free, no sign-up needed."
          />
        </div>
        <div className="mt-10">
          <IeltsMockTest />
        </div>
        <p className="mt-10 text-sm text-ink-60">
          Want a teacher to check your progress? Join our{" "}
          <Link href="/classes" className="font-semibold text-brass-dark underline-offset-4 hover:underline">
            IELTS Preparation class
          </Link>
          . You can also book your official IELTS test at our office.
        </p>
      </Container>
    </div>
  );
}
