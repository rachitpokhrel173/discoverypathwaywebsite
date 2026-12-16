"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import {
  questions,
  checkEligibility,
  summarize,
  formatLakh,
  type EligibilityAnswers,
  type Fit,
} from "@/data/eligibility";
import FlagIcon from "@/components/ui/FlagIcon";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const fitStyle: Record<Fit, { label: string; className: string }> = {
  good: { label: "Good fit", className: "bg-route/15 text-route" },
  possible: { label: "Possible with work", className: "bg-brass/15 text-brass-dark" },
  hard: { label: "Hard right now", className: "bg-ink/10 text-ink-60" },
};

export default function EligibilityCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<EligibilityAnswers>>({});
  const [showAll, setShowAll] = useState(false);

  const finished = step >= questions.length;
  const results = useMemo(
    () => (finished ? checkEligibility(answers as EligibilityAnswers) : []),
    [finished, answers]
  );

  const choose = (value: unknown) => {
    const q = questions[step]!;
    setAnswers((a) => ({ ...a, [q.key]: value }));
    const next = step + 1;
    setStep(next);
    if (next === questions.length) trackEvent("eligibility_complete");
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setShowAll(false);
  };

  if (!finished) {
    const q = questions[step]!;
    const current = answers[q.key];
    return (
      <div className="mx-auto max-w-2xl rounded-pass border border-ink/10 bg-paper p-6 shadow-stamp sm:p-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <span className="mono-label text-ink-60">
            Question {step + 1} of {questions.length}
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
            <div className="h-full rounded-full bg-brass transition-all" style={{ width: `${(step / questions.length) * 100}%` }} />
          </div>
        </div>
        <h2 className="text-2xl text-ink sm:text-3xl">{q.title}</h2>
        {q.help && <p className="mt-2 text-sm text-ink-60">{q.help}</p>}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {q.options.map((o) => (
            <button
              key={String(o.value)}
              type="button"
              onClick={() => choose(o.value)}
              className={cn(
                "min-h-[52px] rounded-pass border px-5 py-3 text-left text-sm font-medium transition-colors",
                current === o.value ? "border-brass bg-brass/10 text-ink" : "border-ink/15 text-ink hover:border-brass hover:bg-brass/5"
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-60 hover:text-ink"
          >
            <ArrowLeft size={16} /> Back
          </button>
        )}
      </div>
    );
  }

  const a = answers as EligibilityAnswers;
  const summary = summarize(a, results);
  const best = results[0]!;
  const visible = showAll ? results : results.slice(0, 4);

  return (
    <div className="space-y-10">
      <div className="rounded-pass border border-ink/10 bg-ink p-6 text-paper sm:p-10">
        <p className="mono-label text-brass-light">Your result</p>
        <h2 className="mt-3 text-2xl text-paper sm:text-3xl">
          {best.fit === "hard"
            ? "There's work to do first, but there is a route."
            : `${best.name} looks like your strongest option.`}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/75">
          This is a quick, rule-of-thumb check, not an admission decision. Every university and embassy has
          its own rules, so a counsellor should confirm it with your real documents. Counselling is free.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/book?destination=${best.slug}&note=${encodeURIComponent(`Eligibility check: ${best.name} (${fitStyle[best.fit].label})`)}`}
            onClick={() => trackEvent("eligibility_book_click", { destination: best.slug })}
            className="btn-primary"
          >
            <CalendarCheck size={18} /> Book a free session
          </Link>
          <a
            href={whatsappLink(`Hi Discovery Pathway, I did the eligibility check on your website:\n\n${summary}`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { page: "/tools/eligibility", placement: "eligibility_result" })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
          >
            <WhatsAppIcon size={20} /> Send my result on WhatsApp
          </a>
          <button type="button" onClick={restart} className="btn-ghost-inverse">
            <RotateCcw size={16} /> Start again
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((r) => (
          <article key={r.slug} className="flex flex-col rounded-pass border border-ink/10 bg-paper p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <FlagIcon countryCode={r.countryCode} label={r.name} className="h-7 w-10" />
                <h3 className="text-xl text-ink">{r.name}</h3>
              </div>
              <span className={cn("mono-label shrink-0 rounded-full px-3 py-1", fitStyle[r.fit].className)}>
                {fitStyle[r.fit].label}
              </span>
            </div>
            <p className="mt-4 text-sm text-ink">
              <span className="font-semibold">Likely route:</span> {r.route}
            </p>
            <p className="mt-1 text-sm text-ink-60">Typical first year: about {formatLakh(r.firstYearCost)}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              {r.reasons.map((reason) => (
                <li key={reason} className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brass-dark" /> {reason}
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-dashed border-ink/15 pt-4">
              <p className="mono-label mb-2 text-ink-60">Next steps</p>
              <ul className="space-y-1.5 text-sm text-ink/80">
                {r.nextSteps.map((s) => (
                  <li key={s} className="flex gap-2">
                    <ArrowRight size={14} className="mt-1 shrink-0 text-brass-dark" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <Link href={`/destinations/${r.slug}`} className="mt-5 text-sm font-semibold text-brass-dark hover:text-ink">
              Read the {r.name} guide →
            </Link>
          </article>
        ))}
      </div>
      {!showAll && results.length > visible.length && (
        <div className="text-center">
          <button type="button" onClick={() => setShowAll(true)} className="btn-secondary">
            Show all {results.length} countries
          </button>
        </div>
      )}

      <CounsellorReview summary={summary} />
    </div>
  );
}

function CounsellorReview({ summary }: { summary: string }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone, summary }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message ?? "Something went wrong. Please try again.");
        return;
      }
      trackEvent("generate_lead", { form: "eligibility" });
      setSent(true);
      toast.success(json.message);
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-pass border-2 border-dashed border-route/40 bg-route/5 p-6 text-center text-sm text-ink">
        <CheckCircle2 size={28} className="mx-auto mb-2 text-route" />
        Sent. A counsellor will look at your answers and call or WhatsApp you within one business day.
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-pass border border-ink/10 bg-paper-dim p-6 sm:p-8">
      <h3 className="text-xl text-ink">Want a counsellor to check this for you?</h3>
      <p className="mt-1 text-sm text-ink-60">We&rsquo;ll send your answers to our team and call you back. Free.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <input
          required
          minLength={2}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full name"
          aria-label="Full name"
          className="min-h-[44px] rounded-lg border border-ink/15 bg-paper px-4 text-sm focus:border-brass focus:outline-none"
        />
        <input
          required
          type="tel"
          minLength={7}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp"
          aria-label="Phone or WhatsApp number"
          className="min-h-[44px] rounded-lg border border-ink/15 bg-paper px-4 text-sm focus:border-brass focus:outline-none"
        />
        <button type="submit" disabled={sending} className="btn-primary">
          {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={16} />} Send to a counsellor
        </button>
      </div>
    </form>
  );
}
