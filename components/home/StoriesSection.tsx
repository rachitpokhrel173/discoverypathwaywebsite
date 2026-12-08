"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Quote, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import FlagIcon from "@/components/ui/FlagIcon";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/lib/utils";
import type { Testimonial } from "@/types";

const countryCodes: Record<string, string> = {
  "South Korea": "kr",
  Japan: "jp",
  Australia: "au",
  "United Kingdom": "gb",
  Canada: "ca",
  USA: "us",
  "United States": "us",
  Germany: "de",
  Finland: "fi",
};

const avatarColors = ["bg-brass", "bg-route", "bg-sky-dark", "bg-brass-dark", "bg-route-light"];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Avatar({ t, index, size = "h-11 w-11 text-sm" }: { t: Testimonial; index: number; size?: string }) {
  if (t.photo) {
    return (
      <span className={`relative shrink-0 overflow-hidden rounded-full ${size}`}>
        <Image src={t.photo} alt={t.name} fill sizes="56px" className="object-cover" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-paper ${size} ${
        avatarColors[index % avatarColors.length]
      }`}
    >
      {initials(t.name)}
    </span>
  );
}

function Stars({ n, className }: { n: number; className: string }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className={i < n ? className : "text-ink/15"} />
      ))}
    </div>
  );
}

export default function StoriesSection() {
  const featured = testimonials.find((t) => t.featured) ?? testimonials[0]!;
  const rest = testimonials.filter((t) => t.id !== featured.id);
  const average = testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;
  const featuredCode = countryCodes[featured.country];
  // Phones show the first few reviews; the rest open with a button.
  const MOBILE_LIMIT = 3;
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="section-pad relative overflow-hidden bg-paper">
      <Container>
        {/* Heading + rating summary */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mono-label mb-3 text-brass-dark">Real student stories</p>
            <h2 className="text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
              They didn&rsquo;t just get a visa. They got a plan.
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper-dim px-5 py-4">
            <p className="font-display text-4xl text-ink">{average.toFixed(1)}</p>
            <div>
              <Stars n={Math.round(average)} className="fill-brass text-brass" />
              <p className="mt-1 text-xs text-ink-60">
                Average from {testimonials.length} student reviews
              </p>
            </div>
          </div>
        </div>

        {/* Featured story */}
        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-pass bg-ink text-paper"
        >
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brass/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-sky/10 blur-3xl" />
          <div className="relative grid lg:grid-cols-[1fr_300px]">
            <div className="p-8 sm:p-12">
              <Quote size={40} className="mb-5 text-brass-light/60" aria-hidden />
              <blockquote className="font-display text-xl leading-snug sm:text-2xl lg:text-[1.7rem]">
                {featured.quote}
              </blockquote>
            </div>
            {/* boarding-pass stub with the student's details */}
            <figcaption className="relative flex flex-col justify-center gap-4 border-t border-dashed border-paper/15 bg-paper/5 p-8 lg:border-l lg:border-t-0">
              <div className="flex items-center gap-3">
                <Avatar t={featured} index={0} size="h-14 w-14 text-lg" />
                <div>
                  <p className="font-semibold">{featured.name}</p>
                  <Stars n={featured.rating} className="fill-brass-light text-brass-light" />
                </div>
              </div>
              <div className="space-y-2 font-mono text-xs text-paper/70">
                <p className="flex items-center gap-2">
                  {featuredCode && <FlagIcon countryCode={featuredCode} label={featured.country} className="h-3.5 w-5" />}
                  {featured.country}
                </p>
                <p>{featured.university}</p>
              </div>
              <span className="mono-label inline-flex w-fit items-center gap-1.5 rounded-full border border-route-light/40 bg-route/20 px-3 py-1 text-route-light">
                <BadgeCheck size={13} /> Visa approved
              </span>
            </figcaption>
          </div>
        </motion.figure>

        {/* All other stories: full quotes, no cut-off scroller */}
        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {rest.map((t, i) => {
            const code = countryCodes[t.country];
            return (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className={`mb-5 break-inside-avoid rounded-pass border ${!showAll && i >= MOBILE_LIMIT ? "hidden sm:block" : ""} border-ink/10 bg-paper-dim p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brass/30 hover:shadow-lg`}
              >
                <Stars n={t.rating} className="fill-brass text-brass" />
                <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-ink/85">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-dashed border-ink/10 pt-4">
                  <Avatar t={t} index={i + 1} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{t.name}</p>
                    <p className="truncate text-xs text-ink-60">{t.university}</p>
                  </div>
                  {code && <FlagIcon countryCode={code} label={t.country} className="h-4 w-6" />}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        {!showAll && rest.length > MOBILE_LIMIT && (
          <button type="button" onClick={() => setShowAll(true)} className="btn-secondary w-full sm:hidden">
            Show all {rest.length} reviews
          </button>
        )}

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/success-stories" className="btn-secondary">
            Read more success stories <ArrowRight size={16} />
          </Link>
          <a
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Star size={16} className="fill-brass text-brass" /> See our Google reviews
          </a>
        </div>
      </Container>
    </section>
  );
}
