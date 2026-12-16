"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CalendarPlus, CheckCircle2, Loader2, MapPin, Phone, Video } from "lucide-react";
import { bookingSchema, BookingValues, meetingModes, sessionTypes, timeSlots } from "@/lib/validations";
import { formatDateLong, formatTime12, googleCalendarLink, upcomingOfficeDays } from "@/lib/booking";
import { cn, siteConfig } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";

const inputClass =
  "min-h-[44px] w-full rounded-lg border border-ink/15 bg-paper px-4 text-sm focus:border-brass focus:outline-none";

const modeIcons = { office: MapPin, phone: Phone, video: Video } as const;

/** Booking request: bookings start tomorrow; the office confirms each one by phone or WhatsApp. */
export default function BookingForm() {
  const params = useSearchParams();
  const [done, setDone] = useState<BookingValues | null>(null);
  const [days, setDays] = useState<string[]>([]);

  // Computed on the client so the dates reflect the visitor's "now", not the build time.
  useEffect(() => setDays(upcomingOfficeDays(14)), []);

  const initialType = sessionTypes.some((s) => s.value === params.get("type")) ? params.get("type")! : "counselling";

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      sessionType: initialType,
      mode: "office",
      date: "",
      time: "",
      email: "",
      destination: params.get("destination") ?? "",
      note: params.get("note") ?? "",
    },
  });

  const sessionType = watch("sessionType");
  const mode = watch("mode");
  const date = watch("date");
  const time = watch("time");

  const session = sessionTypes.find((s) => s.value === sessionType) ?? sessionTypes[0];

  // Trial classes happen in the classroom, so only counselling can be by phone or video.
  useEffect(() => {
    if (sessionType !== "counselling" && mode !== "office") setValue("mode", "office");
  }, [sessionType, mode, setValue]);

  const onSubmit = async (data: BookingValues) => {
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message ?? "Something went wrong. Please try again.");
        return;
      }
      trackEvent("generate_lead", { form: "booking", session_type: data.sessionType, mode: data.mode });
      setDone(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    }
  };

  if (done) {
    const s = sessionTypes.find((x) => x.value === done.sessionType)!;
    const m = meetingModes.find((x) => x.value === done.mode)!;
    const when = `${formatDateLong(done.date)} at ${formatTime12(done.time)}`;
    const calendar = googleCalendarLink({
      title: `${s.label}: Discovery Pathway (to be confirmed)`,
      date: done.date,
      time: done.time,
      minutes: s.minutes,
      details: `Requested ${s.label.toLowerCase()} (${m.label}). Discovery Pathway will call or WhatsApp to confirm. Phone: ${siteConfig.phone}`,
      location: done.mode === "office" ? siteConfig.address : m.label,
    });
    const wa = whatsappLink(
      `Hi Discovery Pathway, I just requested a ${s.label.toLowerCase()} on ${when} (${m.label}). My name is ${done.fullName}.`
    );
    return (
      <div className="rounded-pass border-2 border-dashed border-route/40 bg-route/5 px-6 py-12 text-center">
        <CheckCircle2 size={40} className="mx-auto text-route" />
        <h2 className="mt-4 font-display text-2xl text-ink sm:text-3xl">Booking request sent.</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-60">
          You asked for a <strong className="text-ink">{s.label.toLowerCase()}</strong> on{" "}
          <strong className="text-ink">{when}</strong> ({m.label.toLowerCase()}). We&rsquo;ll call or WhatsApp you on{" "}
          <strong className="text-ink">{done.phone}</strong> to confirm, usually the same working day.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={calendar} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <CalendarPlus size={18} /> Add to Google Calendar
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { page: "/book", placement: "booking_confirmation" })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
          >
            <WhatsAppIcon size={20} /> Message us on WhatsApp
          </a>
        </div>
        <button type="button" onClick={() => setDone(null)} className="mt-6 text-sm font-semibold text-brass-dark underline">
          Book another session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      {/* 1. What */}
      <fieldset>
        <legend className="mono-label mb-4 text-ink-60">1 · What would you like to book?</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sessionTypes.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setValue("sessionType", s.value, { shouldValidate: true })}
              aria-pressed={sessionType === s.value}
              className={cn(
                "rounded-pass border p-4 text-left transition-colors",
                sessionType === s.value ? "border-brass bg-brass/10" : "border-ink/15 hover:border-ink/40"
              )}
            >
              <span className="block text-sm font-semibold text-ink">{s.label}</span>
              <span className="mt-1 block text-xs text-ink-60">
                {s.minutes} minutes · {s.value === "counselling" ? "free" : "free trial"}
              </span>
            </button>
          ))}
        </div>
        {errors.sessionType && <p className="mt-2 text-xs text-red-600">{errors.sessionType.message}</p>}
      </fieldset>

      {/* 2. How */}
      <fieldset>
        <legend className="mono-label mb-4 text-ink-60">2 · How would you like to meet?</legend>
        <div className="flex flex-wrap gap-2">
          {meetingModes.map((m) => {
            const Icon = modeIcons[m.value];
            const disabled = sessionType !== "counselling" && m.value !== "office";
            return (
              <button
                key={m.value}
                type="button"
                disabled={disabled}
                onClick={() => setValue("mode", m.value, { shouldValidate: true })}
                aria-pressed={mode === m.value}
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  mode === m.value ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink hover:bg-ink/5"
                )}
              >
                <Icon size={16} /> {m.label}
              </button>
            );
          })}
        </div>
        {sessionType !== "counselling" && (
          <p className="mt-2 text-xs text-ink-60">Trial classes take place at our Banepa office.</p>
        )}
      </fieldset>

      {/* 3. When */}
      <fieldset>
        <legend className="mono-label mb-4 text-ink-60">3 · Pick a day and time (Nepal time)</legend>
        {days.length === 0 ? (
          <div className="h-20 animate-pulse rounded-pass bg-paper-dim" />
        ) : (
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
            {days.map((d) => {
              const dt = new Date(`${d}T00:00:00Z`);
              const selected = date === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setValue("date", d, { shouldValidate: true })}
                  aria-pressed={selected}
                  aria-label={formatDateLong(d)}
                  className={cn(
                    "flex w-16 shrink-0 flex-col items-center rounded-pass border py-3 transition-colors",
                    selected ? "border-brass bg-brass text-paper" : "border-ink/15 text-ink hover:border-ink/40"
                  )}
                >
                  <span className="text-[11px] uppercase tracking-wide opacity-80">
                    {dt.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" })}
                  </span>
                  <span className="font-display text-xl">{dt.getUTCDate()}</span>
                  <span className="text-[11px] opacity-80">
                    {dt.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })}
                  </span>
                </button>
              );
            })}
          </div>
        )}
        {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date.message}</p>}

        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {timeSlots.map((t) => (
            <button
              key={t}
              type="button"
              disabled={!date}
              onClick={() => setValue("time", t, { shouldValidate: true })}
              aria-pressed={time === t}
              className={cn(
                "min-h-[44px] rounded-lg border text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                time === t ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink hover:bg-ink/5"
              )}
            >
              {formatTime12(t)}
            </button>
          ))}
        </div>
        {!date && <p className="mt-2 text-xs text-ink-60">Choose a day first. We&rsquo;re open Sunday to Friday; closed Saturday.</p>}
        {errors.time && <p className="mt-1 text-xs text-red-600">{errors.time.message}</p>}
        <input type="hidden" {...register("date")} />
        <input type="hidden" {...register("time")} />
      </fieldset>

      {/* 4. Who */}
      <fieldset className="rounded-pass border border-ink/10 bg-paper p-6 sm:p-8">
        <legend className="mono-label px-2 text-ink-60">4 · Your details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-ink">
              Full name
            </label>
            <input id="fullName" {...register("fullName")} className={inputClass} placeholder="Your full name" aria-invalid={!!errors.fullName} />
            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
              Phone / WhatsApp
            </label>
            <input id="phone" type="tel" {...register("phone")} className={inputClass} placeholder="98XXXXXXXX" aria-invalid={!!errors.phone} />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
              Email <span className="font-normal text-ink-60">(optional)</span>
            </label>
            <input id="email" type="email" {...register("email")} className={inputClass} placeholder="you@email.com" aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="note" className="mb-1.5 block text-sm font-medium text-ink">
              Anything we should know? <span className="font-normal text-ink-60">(optional)</span>
            </label>
            <textarea
              id="note"
              rows={3}
              {...register("note")}
              className="w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm focus:border-brass focus:outline-none"
              placeholder="e.g. I finished +2 in 2025 and want to study in Korea."
            />
          </div>
        </div>
      </fieldset>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-60">
          {date && time ? (
            <>
              <strong className="text-ink">{session.label}</strong> · {formatDateLong(date)} · {formatTime12(time)}
            </>
          ) : (
            "Free. No payment needed. We confirm every booking by phone or WhatsApp."
          )}
        </p>
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <CalendarPlus size={18} />}
          Request this slot
        </button>
      </div>
    </form>
  );
}
