import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, CheckCircle2, Lightbulb, Target, XCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ScoreCalculator from "@/components/tools/ScoreCalculator";
import { testGuides } from "@/data/testGuides";
import { classes, formatNpr } from "@/data/classes";
import { team } from "@/data/team";
import { siteConfig, cn } from "@/lib/utils";

export function generateStaticParams() {
  return testGuides.map((g) => ({ test: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ test: string }> }): Promise<Metadata> {
  const { test } = await params;
  const guide = testGuides.find((g) => g.slug === test);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: `/classes/${guide.slug}` },
  };
}

export default async function TestGuidePage({ params }: { params: Promise<{ test: string }> }) {
  const { test } = await params;
  const guide = testGuides.find((g) => g.slug === test);
  if (!guide) notFound();
  const cls = classes.find((c) => c.id === guide.id);
  const instructors = (cls?.instructorIds ?? []).map((id) => team.find((m) => m.id === id)).filter((m) => m !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    mainEntityOfPage: `${siteConfig.url}/classes/${guide.slug}`,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en",
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-ink pb-14 pt-8 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Classes", href: "/classes" }, { label: guide.testName }]} />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <span className="mono-label mb-4 inline-block text-brass-light">{guide.kind === "basics" ? "Class guide" : "Score guide"} · {guide.testName}</span>
              <h1 className="text-4xl text-paper sm:text-5xl">{guide.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">{guide.intro}</p>
            </div>
            {cls && (
              <div className="rounded-pass border border-paper/15 bg-paper/5 p-6">
                <p className="mono-label text-paper/60">{cls.name}</p>
                <p className="mt-1 font-display text-4xl text-paper">{formatNpr(cls.fee)}</p>
                <p className="text-xs text-paper/60">whole course</p>
                <p className="mt-4 flex items-start gap-2 text-sm text-paper/90">
                  <BadgeCheck size={18} className="mt-0.5 shrink-0 text-route-light" />
                  Free if you study abroad and apply through Discovery Pathway.
                </p>
                {instructors.length > 0 && (
                  <p className="mt-3 text-sm text-paper/70">Taught by {instructors.map((m) => m.name).join(" and ")}</p>
                )}
                <Link href="/contact" className="btn-primary mt-5 w-full justify-center">
                  Join the class <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </Container>
      </div>

      {/* Quick facts */}
      <section className="border-b border-ink/10 bg-paper">
        <Container className="grid grid-cols-2 gap-px bg-ink/10 sm:grid-cols-3 lg:grid-cols-5">
          {guide.facts.map((f) => (
            <div key={f.label} className="bg-paper px-4 py-5">
              <p className="mono-label text-ink-60">{f.label}</p>
              <p className="mt-1 text-sm font-medium leading-snug text-ink">{f.value}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Test format */}
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading
            eyebrow={guide.kind === "basics" ? "What you learn" : "Test format"}
            title={guide.kind === "basics" ? "What the class covers" : `What's in the ${guide.testName}`}
            className="mb-8"
          />
          <div className={cn("grid gap-4", guide.sections.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3")}>
            {guide.sections.map((s) => (
              <div key={s.name} className="rounded-pass border border-ink/10 bg-paper p-5">
                <h3 className="text-xl text-ink">{s.name}</h3>
                {s.time && <p className="mono-label mt-1 text-brass-dark">{s.time}</p>}
                <p className="mt-3 text-sm leading-relaxed text-ink-60">{s.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How scoring works */}
      <section className="section-pad bg-paper-dim">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow={guide.kind === "basics" ? "The class" : "Scoring"} title={guide.headings?.scoring ?? "How your score is calculated"} />
          <ol className="space-y-4">
            {guide.scoring.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-sm text-paper">
                  {i + 1}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-ink sm:text-base">{p}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Tables */}
      <section className="section-pad bg-paper">
        <Container>
          <SectionHeading eyebrow={guide.headings?.tablesEyebrow ?? "Score tables"} title={guide.headings?.tables ?? "Find your score"} className="mb-8" />
          <div className={cn("grid gap-6", guide.tables.length > 1 && "lg:grid-cols-3")}>
            {guide.tables.map((t) => (
              <div key={t.title} className="overflow-hidden rounded-pass border border-ink/10">
                <div className="bg-ink px-5 py-4">
                  <h3 className="text-lg text-paper">{t.title}</h3>
                  {t.caption && <p className="mt-0.5 text-xs text-paper/60">{t.caption}</p>}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-ink/10 bg-paper-dim">
                        {t.columns.map((c) => (
                          <th key={c} className="whitespace-nowrap px-4 py-2.5 text-left font-semibold text-ink">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody translate="no" className="notranslate">
                      {t.rows.map((row, i) => (
                        <tr key={i} className="border-b border-ink/5 last:border-0 even:bg-paper-dim/50">
                          {row.map((cell, j) => (
                            <td
                              key={j}
                              className={cn(
                                "px-4 py-2 font-mono text-ink-60",
                                j === 0 && "font-semibold text-ink",
                                j === t.highlight && "font-semibold text-brass-dark"
                              )}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-60">{guide.sourceNote}</p>
        </Container>
      </section>

      {/* Worked examples */}
      <section className="section-pad bg-paper-dim">
        <Container>
          <SectionHeading eyebrow={guide.headings?.examplesEyebrow ?? "Worked examples"} title={guide.headings?.examples ?? "See how it adds up"} className="mb-8" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guide.examples.map((ex) => (
              <div key={ex.title} className="flex flex-col rounded-pass border border-ink/10 bg-paper p-6">
                <h3 className="text-lg text-ink">{ex.title}</h3>
                <ul className="mt-3 space-y-1.5 font-mono text-[13px] text-ink-60">
                  {ex.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <p
                  className={cn(
                    "mt-auto flex items-start gap-2 pt-4 text-sm font-semibold",
                    ex.pass === false ? "text-[#9B2C2C]" : "text-route"
                  )}
                >
                  {ex.pass === false ? <XCircle size={17} className="mt-0.5 shrink-0" /> : <CheckCircle2 size={17} className="mt-0.5 shrink-0" />}
                  {ex.result}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Calculator */}
      {guide.calculator && (
        <section className="section-pad bg-paper">
          <Container>
            <ScoreCalculator type={guide.calculator} />
          </Container>
        </section>
      )}

      {/* Targets + tips */}
      <section className="section-pad bg-paper-dim">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-pass border border-ink/10 bg-paper p-6 sm:p-8">
            <p className="mono-label flex items-center gap-2 text-brass-dark">
              <Target size={15} /> What score do you need?
            </p>
            <dl className="mt-5 divide-y divide-ink/10">
              {guide.targets.map((t) => (
                <div key={t.label} className="grid gap-1 py-3 sm:grid-cols-[1fr_1.2fr] sm:gap-4">
                  <dt className="text-sm font-medium text-ink">{t.label}</dt>
                  <dd className="text-sm text-ink-60">{t.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-ink-60">{guide.targetsNote}</p>
          </div>
          <div className="rounded-pass border border-ink/10 bg-paper p-6 sm:p-8">
            <p className="mono-label flex items-center gap-2 text-brass-dark">
              <Lightbulb size={15} /> Tips from our classroom
            </p>
            <ul className="mt-5 space-y-3">
              {guide.tips.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-route" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Other guides + CTA */}
      <section className="bg-ink py-14">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-2xl text-paper sm:text-3xl">Ready to get the score you need?</p>
            <p className="mt-2 text-sm text-paper/70">
              Join our {cls?.short ?? guide.testName} class in Banepa: free if you apply through Discovery Pathway.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {testGuides
                .filter((g) => g.slug !== guide.slug)
                .map((g) => (
                  <Link
                    key={g.slug}
                    href={`/classes/${g.slug}`}
                    className="rounded-full border border-paper/20 px-4 py-2 text-sm text-paper/80 transition-colors hover:border-paper hover:text-paper"
                  >
                    {g.kind === "basics" ? `${g.testName} basics` : `${g.testName} guide`}
                  </Link>
                ))}
            </div>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Book Free Consultation <ArrowRight size={16} />
          </Link>
        </Container>
      </section>
    </div>
  );
}
