import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JapanesePractice from "@/components/tools/japanese/JapanesePractice";

export const metadata: Metadata = {
  title: "Free Japanese Practice — Kana, Vocabulary & JLPT Mock Exams",
  description:
    "Practise hiragana and katakana, learn JLPT N5 vocabulary with flashcards, and take short JLPT N5/N4-style mock exams — free, no sign-up.",
  alternates: { canonical: "/japanese-practice" },
};

export default function JapanesePracticePage() {
  return (
    <div className="section-pad bg-paper">
      <Container>
        <Breadcrumbs items={[{ label: "Classes", href: "/classes" }, { label: "Japanese Practice" }]} />
        <div className="mt-6">
          <SectionHeading
            eyebrow="Free Japanese practice"
            title="Get ready for Japan, one character at a time."
            description="Drill hiragana and katakana, build your everyday N5 vocabulary, and test yourself with short JLPT-style mock exams. Free, no sign-up needed."
          />
        </div>
        <div className="mt-10">
          <JapanesePractice />
        </div>
        <p className="mt-10 text-sm text-ink-60">
          Want a teacher to guide you? Join our{" "}
          <Link href="/classes" className="font-semibold text-brass-dark underline-offset-4 hover:underline">
            Japanese Language Class
          </Link>{" "}
          or read the{" "}
          <Link href="/destinations/japan" className="font-semibold text-brass-dark underline-offset-4 hover:underline">
            Study in Japan guide
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
