import type { Metadata } from "next";
import { ogImage } from "@/lib/ogImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { resources, getResourceBySlug } from "@/data/resources";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { renderMarkdown } from "@/lib/markdown";
import { siteConfig } from "@/lib/utils";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getResourceBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/resources/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: ogImage(post.coverImage) }],
    },
  };
}

export default async function ResourcePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getResourceBySlug(slug);
  if (!post) notFound();

  const related = resources.filter((r) => r.slug !== post.slug && r.category === post.category).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.url}${ogImage(post.coverImage)}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/resources/${post.slug}`,
    },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    about: post.category,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/apple-touch-icon.png`,
      },
    },
  };

  const faqJsonLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <div className="section-pad bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <Container className="max-w-2xl">
        <Breadcrumbs items={[{ label: "Resources", href: "/resources" }, { label: post.title }]} />

        <div className="mt-6">
          <span className="mono-label text-brass-dark">{post.category}</span>
          <h1 className="mt-3 text-3xl text-ink sm:text-4xl">{post.title}</h1>
          <div className="mt-4 flex items-center gap-4 font-mono text-xs text-ink-60">
            <span>
              {post.updatedAt ? "Updated " : ""}
              {new Date(post.updatedAt ?? post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {post.readingTime}
            </span>
          </div>
        </div>

        <div className="mt-10">{renderMarkdown(post.content)}</div>

        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-12 rounded-pass border border-ink/10 bg-paper-dim p-6 sm:p-8">
            <h2 className="text-2xl text-ink">Quick answers</h2>
            <div className="mt-6 space-y-5">
              {post.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-base font-semibold text-ink">{f.q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 rounded-pass bg-ink p-6 text-paper sm:p-8">
          <p className="mono-label text-brass-light">Free, from Discovery Pathway</p>
          <p className="mt-2 font-display text-xl">Want us to check your own case?</p>
          <p className="mt-2 text-sm text-paper/75">
            Book a free counselling session at our Banepa office, by phone or video, or try the two-minute eligibility check.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/book" className="btn-primary">Book a free session</Link>
            <Link href="/tools/eligibility" className="btn-ghost-inverse">Check my eligibility</Link>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-ink/10 pt-10">
            <p className="mono-label mb-5 text-ink-60">Related Reading</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/resources/${r.slug}`}
                  className="rounded-pass border border-ink/10 bg-paper-dim p-5 transition-colors hover:border-brass"
                >
                  <p className="text-sm font-semibold text-ink">{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link href="/resources" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brass-dark">
          <ArrowLeft size={16} /> Back to all resources
        </Link>
      </Container>
    </div>
  );
}
