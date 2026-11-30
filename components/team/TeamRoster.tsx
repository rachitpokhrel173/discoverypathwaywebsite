"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Facebook,
  X,
  ChevronLeft,
  ChevronRight,
  Link2,
  Check,
  ArrowUpRight,
  Quote,
} from "lucide-react";
import { team, teamGroups, teamRouting } from "@/data/team";
import type { TeamMember } from "@/types";
import { cn } from "@/lib/utils";

const firstName = (name: string) => name.split(" ")[0];

function whatsappLink(member: TeamMember) {
  const text = `Hi ${firstName(member.name)}, I found you on the Discovery Pathway website and would like some help.`;
  return `https://wa.me/${member.whatsapp}?text=${encodeURIComponent(text)}`;
}

function Photo({
  member,
  sizes,
  className,
  priority,
}: {
  member: TeamMember;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className={cn("relative overflow-hidden bg-paper-dim", className)}>
      {member.photo && !failed ? (
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-display text-4xl text-brass-dark">
          {initials}
        </div>
      )}
    </div>
  );
}

function LeaderCard({ member, onOpen }: { member: TeamMember; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className="group grid overflow-hidden rounded-pass border border-ink/10 bg-paper text-left shadow-stamp transition-shadow hover:shadow-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass sm:grid-cols-[0.85fr_1fr]"
      aria-label={`${member.name}, ${member.role}. Read the ${member.messageTitle}`}
    >
      <div className="relative">
        <Photo member={member} sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 100vw" className="aspect-[4/5] h-full w-full" priority />
        {member.badge && (
          <span className="mono-label absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 text-paper backdrop-blur">
            {member.badge}
          </span>
        )}
      </div>
      <div className="flex flex-col p-6 sm:p-7">
        <Quote size={26} className="text-brass/30" aria-hidden />
        <p className="mt-2 line-clamp-4 font-display text-lg leading-snug text-ink">
          {member.message[0]}
        </p>
        <div className="mt-auto pt-6">
          <h3 className="text-xl text-ink sm:text-2xl">{member.name}</h3>
          <p className="mono-label mt-1 text-brass-dark">{member.role}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brass-dark">
            {member.messageTitle}
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function MemberCard({ member, onOpen, index }: { member: TeamMember; onOpen: () => void; index: number }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onOpen}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-pass border border-ink/10 bg-paper text-left transition-shadow hover:shadow-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
      aria-label={`${member.name}, ${member.role}. Open profile`}
    >
      <Photo member={member} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl text-ink">{member.name}</h3>
        <p className="mono-label mt-1 text-brass-dark">{member.role}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-60">{member.bio}</p>
        {member.focus && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {member.focus.map((f) => (
              <span key={f} className="rounded-full bg-paper-dim px-2.5 py-1 text-xs text-ink-60">
                {f}
              </span>
            ))}
          </div>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brass-dark">
          View profile & message
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.button>
  );
}

function MemberModal({
  member,
  onClose,
  onPrev,
  onNext,
}: {
  member: TeamMember;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    setCopied(false);
  }, [member.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/team#${member.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-modal-name"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-t-pass bg-paper shadow-panel sm:rounded-pass md:grid-cols-[0.8fr_1.2fr]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-stamp transition-colors hover:bg-ink hover:text-paper"
        >
          <X size={18} />
        </button>

        <div className="relative hidden md:block">
          <Photo member={member} sizes="360px" className="h-full w-full" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent p-6 pt-16">
            {member.badge && (
              <span className="mono-label mb-3 inline-block rounded-full bg-brass px-3 py-1 text-paper">{member.badge}</span>
            )}
            <p className="font-display text-2xl text-paper">{member.name}</p>
            <p className="mono-label mt-1 text-brass-light">{member.role}</p>
          </div>
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="flex items-center gap-4 md:hidden">
              <Photo member={member} sizes="80px" className="h-20 w-20 shrink-0 rounded-full" />
              <div>
                <p className="font-display text-xl text-ink">{member.name}</p>
                <p className="mono-label mt-1 text-brass-dark">{member.role}</p>
              </div>
            </div>

            <span className="mono-label mt-6 inline-block text-brass-dark md:mt-0">{member.messageTitle}</span>
            <h2 id="team-modal-name" className="sr-only">
              {member.name}, {member.role}
            </h2>
            <div className="mt-4 space-y-4 border-l-2 border-brass/30 pl-5">
              {member.message.map((p, i) => (
                <p key={i} className={cn("leading-relaxed", i === 0 ? "font-display text-lg text-ink" : "text-sm text-ink-60 sm:text-base")}>
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-5 font-display text-base italic text-ink">— {member.name}</p>

            <div className="mt-8 rounded-xl bg-paper-dim p-5">
              <p className="mono-label text-ink-60">What {firstName(member.name)} does</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-60">{member.bio}</p>
              {member.focus && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {member.focus.map((f) => (
                    <span key={f} className="rounded-full bg-paper px-2.5 py-1 text-xs text-ink-60">
                      {f}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-ink/10 p-4 sm:px-8">
            {member.whatsapp && (
              <a
                href={whatsappLink(member)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-route px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-route-dark"
              >
                <MessageCircle size={16} /> WhatsApp {firstName(member.name)}
              </a>
            )}
            {member.facebook && (
              <a
                href={member.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-60 transition-colors hover:border-sky hover:text-sky-dark"
              >
                <Facebook size={16} />
              </a>
            )}
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/15 px-3.5 text-sm text-ink-60 transition-colors hover:border-ink/40 hover:text-ink"
            >
              {copied ? <Check size={15} className="text-route" /> : <Link2 size={15} />}
              {copied ? "Copied" : "Copy link"}
            </button>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous team member"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next team member"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamRoster() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof teamGroups)[number]["id"]>("all");
  const lastFocused = useRef<HTMLElement | null>(null);

  const leaders = team.filter((m) => m.group === "leadership");
  const others = team.filter((m) => m.group !== "leadership");
  const visible = filter === "all" ? others : others.filter((m) => m.group === filter);
  const showLeaders = filter === "all" || filter === "leadership";

  const open = useCallback((id: string) => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setOpenId(id);
    history.replaceState(null, "", `#${id}`);
  }, []);

  const close = useCallback(() => {
    setOpenId(null);
    history.replaceState(null, "", window.location.pathname + window.location.search);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenId((current) => {
        const i = team.findIndex((m) => m.id === current);
        const target = team[(i + dir + team.length) % team.length];
        if (!target) return current;
        history.replaceState(null, "", `#${target.id}`);
        return target.id;
      });
    },
    []
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  // Open a profile from a shared link like /team#amit-neupane
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (team.some((m) => m.id === id)) setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const current = team.find((m) => m.id === openId);

  return (
    <div>
      {/* Who should I talk to? */}
      <div className="rounded-pass bg-ink p-6 sm:p-8">
        <p className="mono-label text-brass-light">Not sure who to ask?</p>
        <p className="mt-2 font-display text-2xl text-paper">Pick what you need, and we&rsquo;ll show you the right person.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {teamRouting.map(({ need, memberId }) => {
            const m = team.find((t) => t.id === memberId);
            if (!m) return null;
            return (
              <button
                key={need}
                type="button"
                onClick={() => open(memberId)}
                className="group inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 py-1.5 pl-1.5 pr-4 text-sm text-paper/85 transition-colors hover:border-brass-light hover:bg-paper/10 hover:text-paper"
              >
                <Photo member={m} sizes="28px" className="h-7 w-7 shrink-0 rounded-full" />
                {need}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter team">
        {teamGroups.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={filter === g.id}
            onClick={() => setFilter(g.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filter === g.id
                ? "border-ink bg-ink text-paper"
                : "border-ink/15 text-ink-60 hover:border-ink/40 hover:text-ink"
            )}
          >
            {g.label}
          </button>
        ))}
      </div>

      {showLeaders && (
        <section className="mt-8">
          <h2 className="sr-only">Founders</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {leaders.map((m) => (
              <LeaderCard key={m.id} member={m} onOpen={() => open(m.id)} />
            ))}
          </div>
        </section>
      )}

      {filter !== "leadership" && (
        <section className="mt-6">
          <h2 className="sr-only">Team</h2>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((m, i) => (
                <MemberCard key={m.id} member={m} index={i} onOpen={() => open(m.id)} />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      )}

      <AnimatePresence>
        {current && <MemberModal key="modal" member={current} onClose={close} onPrev={prev} onNext={next} />}
      </AnimatePresence>
    </div>
  );
}
