"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Plane, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import FlagIcon from "@/components/ui/FlagIcon";
import { siteConfig } from "@/lib/utils";

// Destinations the boarding pass cycles through (airport code + city)
const routes = [
  { slug: "south-korea", country: "South Korea", countryCode: "kr", code: "ICN", city: "Seoul" },
  { slug: "japan", country: "Japan", countryCode: "jp", code: "NRT", city: "Tokyo" },
  { slug: "australia", country: "Australia", countryCode: "au", code: "SYD", city: "Sydney" },
  { slug: "united-kingdom", country: "United Kingdom", countryCode: "gb", code: "LHR", city: "London" },
  { slug: "canada", country: "Canada", countryCode: "ca", code: "YYZ", city: "Toronto" },
  { slug: "usa", country: "USA", countryCode: "us", code: "JFK", city: "New York" },
  { slug: "germany", country: "Germany", countryCode: "de", code: "BER", city: "Berlin" },
  { slug: "finland", country: "Finland", countryCode: "fi", code: "HEL", city: "Helsinki" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [i, setI] = useState(0);
  const route = routes[i]!;

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % routes.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-ink pb-20 pt-14 sm:pb-28 sm:pt-20">
      {/* Background: real photo of a Discovery Pathway batch landing at Incheon */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/slider/slide-6-korea.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        {/* dotted grid texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, #F6F4EE 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brass/25 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-sky/10 blur-3xl" />
      </div>

      <Container className="relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-6">
        {/* ——— Left: message ——— */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <span className="mono-label mb-6 inline-flex items-start gap-2.5 rounded-2xl border border-paper/20 bg-paper/5 px-4 py-2 leading-relaxed text-paper/80 backdrop-blur sm:items-center sm:rounded-full">
            <span className="relative mt-[0.45em] flex h-2 w-2 shrink-0 sm:mt-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky" />
            </span>
            {/* Phones: two tidy lines (status / location). Wider screens: one line. */}
            <span className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-1.5">
              <span className="whitespace-nowrap">Government registered · ECAN-registered</span>
              <span className="whitespace-nowrap">
                <span className="hidden sm:inline">· </span>Banepa, Kavrepalanchok, Nepal
              </span>
            </span>
          </span>

          <h1 className="text-4xl leading-[1.08] text-paper sm:text-5xl lg:text-6xl">
            Your global education
            <br />
            begins in{" "}
            <span className="bg-gradient-to-r from-sky-light via-brass-light to-sky bg-clip-text text-transparent">
              Banepa.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/75 sm:text-lg">
            {siteConfig.stats.yearsActive} years, {siteConfig.stats.visasApproved}+ visas approved and a{" "}
            {siteConfig.stats.successRate}% success rate. We take you from your first consultation all the way to
            the boarding gate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary shadow-lg shadow-brass/30">
              Book Free Consultation <ArrowRight size={16} />
            </Link>
            <Link href="/destinations" className="btn-ghost-inverse">
              Explore Destinations
            </Link>
          </div>

          {/* Popular routes */}
          <div className="mt-10">
            <p className="mono-label mb-3 text-paper/50">Popular routes</p>
            <div className="flex flex-wrap gap-2">
              {routes.map((r, n) => (
                <Link
                  key={r.slug}
                  href={`/destinations/${r.slug}`}
                  onMouseEnter={() => setI(n)}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                    n === i
                      ? "border-sky/60 bg-sky/15 text-paper"
                      : "border-paper/15 bg-paper/5 text-paper/75 hover:border-paper/40 hover:text-paper"
                  }`}
                >
                  <FlagIcon countryCode={r.countryCode} label={r.country} className="h-3.5 w-5 ring-paper/20" />
                  {r.country}
                </Link>
              ))}
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-paper/25 px-3 py-1.5 text-xs font-medium text-paper/60 transition-colors hover:border-paper/50 hover:text-paper"
              >
                + more
              </Link>
            </div>
          </div>
        </motion.div>

        {/* ——— Right: animated boarding pass ——— */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* dashed flight path behind the pass */}
          <svg
            aria-hidden
            viewBox="0 0 400 200"
            className="pointer-events-none absolute -left-16 -top-20 hidden w-[130%] text-sky/40 sm:block"
          >
            <motion.path
              d="M10 180 C 120 20, 280 10, 390 90"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.4, ease: "easeInOut" }}
            />
          </svg>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ rotate: -2 }}
          >
            <div className="relative flex overflow-hidden rounded-pass bg-paper shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <div className="flex-1 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-ink-60">Boarding Pass</span>
                  <span className="mono-label inline-flex items-center gap-1 rounded-full bg-route/10 px-3 py-1 text-route">
                    <BadgeCheck size={12} /> Confirmed
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="mono-label text-ink-60">From</p>
                    <p className="font-display text-3xl text-ink">BNP</p>
                    <p className="flex items-center gap-1.5 text-xs text-ink-60">
                      <FlagIcon countryCode="np" label="Nepal" className="h-3 w-4" /> Banepa
                    </p>
                  </div>

                  <div className="mb-5 flex flex-1 items-center gap-1 text-brass">
                    <span className="h-px flex-1 border-t border-dashed border-ink/25" />
                    <Plane size={16} className="rotate-45" />
                    <span className="h-px flex-1 border-t border-dashed border-ink/25" />
                  </div>

                  <div className="min-w-[96px] text-right">
                    <p className="mono-label text-ink-60">To</p>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={route.code}
                        initial={{ opacity: 0, filter: "blur(4px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, filter: "blur(4px)" }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="font-display text-3xl text-ink">{route.code}</p>
                        <p className="flex items-center justify-end gap-1.5 whitespace-nowrap text-xs text-ink-60">
                          {route.city}
                          <FlagIcon countryCode={route.countryCode} label={route.country} className="h-3 w-4" />
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-4 border-t border-dashed border-ink/15 pt-5">
                  <div>
                    <p className="mono-label text-ink-60">Gate</p>
                    <p className="font-mono text-sm text-ink">D-2</p>
                  </div>
                  <div>
                    <p className="mono-label text-ink-60">Status</p>
                    <p className="font-mono text-sm text-route">Approved</p>
                  </div>
                  <div>
                    <p className="mono-label text-ink-60">Success</p>
                    <p className="font-mono text-sm text-ink">{siteConfig.stats.successRate}%</p>
                  </div>
                </div>

                <div aria-hidden className="relative mt-6 h-14 w-full overflow-hidden rounded-lg bg-ink/5">
                  <div className="absolute inset-0 flex items-center justify-center gap-1">
                    {Array.from({ length: 40 }).map((_, n) => (
                      <span key={n} className="h-9 bg-ink/70" style={{ width: n % 3 === 0 ? "3px" : "1.5px" }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="perforated w-16 shrink-0 bg-gradient-to-b from-brass to-brass-dark sm:w-20">
                <div className="flex h-full items-center justify-center">
                  <span className="mono-label rotate-90 whitespace-nowrap text-paper">DISCOVERY PATHWAY</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* floating proof cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute -bottom-14 -left-2 z-10 sm:-left-10"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-3 rounded-2xl border border-paper/15 bg-ink-soft px-4 py-3 shadow-xl"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-route/20 text-route-light">
                <BadgeCheck size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-paper">{siteConfig.stats.visasApproved}+ visas approved</p>
                <p className="text-xs text-paper/60">and counting</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute -right-2 -top-10 z-10 sm:-right-8"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2 rounded-2xl border border-paper/10 bg-paper px-4 py-2.5 shadow-xl"
            >
              <ShieldCheck size={16} className="text-brass" />
              <p className="text-xs font-semibold text-ink">{siteConfig.stats.destinations}+ countries</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
