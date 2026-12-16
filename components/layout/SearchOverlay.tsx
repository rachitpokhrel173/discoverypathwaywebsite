"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { X, Search as SearchIcon, ArrowRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { faqs } from "@/data/faqs";
import { footerLinks, primaryNav } from "@/data/navigation";
import { siteConfig } from "@/lib/utils";

interface SearchResult {
  title: string;
  description: string;
  href: string;
  type: string;
}

// Every page in the menus, so searches like "cost", "korea universities" or "team" find a page.
const pages: SearchResult[] = (() => {
  const seen = new Map<string, SearchResult>();
  const add = (title: string, href: string, description = "") => {
    if (href.startsWith("/destinations/") && !href.includes("/universities") && href !== "/destinations/compare") return;
    if (!seen.has(href)) seen.set(href, { title, description, href, type: "Page" });
  };
  for (const item of primaryNav) {
    if (item.href) add(item.label, item.href);
    item.columns?.forEach((c) => c.links.forEach((l) => add(l.label, l.href, l.description)));
  }
  Object.values(footerLinks).flat().forEach((l) => add(l.label, l.href));
  add("IELTS Practice", "/ielts-practice", "Free full IELTS mock test: listening, reading, writing & speaking");
  add("Japanese Practice", "/japanese-practice", "Free hiragana, katakana, N5 vocabulary & JLPT mock exams");
  add("Contact", "/contact", "Book a free consultation, office address & hours");
  return [...seen.values()];
})();

const suggestions: SearchResult[] = [
  { title: "Korea Universities", description: "Fees, scholarships & application dates", href: "/destinations/south-korea/universities", type: "Popular" },
  { title: "Cost Calculator", description: "Estimate your study abroad budget", href: "/tools/cost-calculator", type: "Popular" },
  { title: "Visa & Application Process", description: "Every step from consultation to departure", href: "/process", type: "Popular" },
  { title: "Book Free Consultation", description: "Pick a day and time online", href: "/book", type: "Popular" },
  { title: "Eligibility Check", description: "Which countries fit your marks and budget?", href: "/tools/eligibility", type: "Popular" },
];

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const results: SearchResult[] = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase().trim();
    const words = q.split(/\s+/);
    const pageResults = pages.filter((p) => {
      const text = `${p.title} ${p.description}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
    const destResults: SearchResult[] = destinations
      .filter((d) => d.name.toLowerCase().includes(q) || d.tagline.toLowerCase().includes(q))
      .map((d) => ({
        title: d.name,
        description: d.tagline,
        href: `/destinations/${d.slug}`,
        type: "Destination",
      }));

    const faqResults: SearchResult[] = faqs
      .filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
      .slice(0, 5)
      .map((f) => ({
        title: f.question,
        description: f.answer,
        href: `/faq#${f.id}`,
        type: "FAQ",
      }));

    return [...pageResults.slice(0, 5), ...destResults, ...faqResults];
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="mx-auto mt-24 w-[92%] max-w-2xl rounded-pass bg-paper shadow-panel"
      >
        <div className="flex items-center gap-3 border-b border-ink/10 px-5 py-4">
          <SearchIcon size={20} className="text-ink-60" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              const first = results[0];
              if (e.key === "Enter" && first) {
                router.push(first.href);
                onClose();
              }
            }}
            type="search"
            aria-label="Search the site"
            placeholder="Search destinations, FAQs, resources…"
            className="flex-1 bg-transparent text-base text-ink placeholder:text-ink-60 focus:outline-none"
          />
          <button onClick={onClose} aria-label="Close search" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-ink/5">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim().length >= 2 && results.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-ink-60">
              <p>No results for &ldquo;{query}&rdquo;.</p>
              <p className="mt-2">
                Ask us directly —{" "}
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brass-dark underline underline-offset-2"
                >
                  message us on WhatsApp
                </a>
                .
              </p>
            </div>
          )}
          {results.map((r) => (
            <Link
              key={r.href + r.title}
              href={r.href}
              onClick={onClose}
              className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 hover:bg-ink/5"
            >
              <div>
                <span className="mono-label text-brass-dark">{r.type}</span>
                <p className="mt-1 text-sm font-semibold text-ink">{r.title}</p>
                <p className="line-clamp-1 text-xs text-ink-60">{r.description}</p>
              </div>
              <ArrowRight size={16} className="mt-1 shrink-0 text-ink-60 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
          {query.trim().length < 2 &&
            suggestions.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                onClick={onClose}
                className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 hover:bg-ink/5"
              >
                <div>
                  <span className="mono-label text-brass-dark">{r.type}</span>
                  <p className="mt-1 text-sm font-semibold text-ink">{r.title}</p>
                  <p className="line-clamp-1 text-xs text-ink-60">{r.description}</p>
                </div>
                <ArrowRight size={16} className="mt-1 shrink-0 text-ink-60 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
