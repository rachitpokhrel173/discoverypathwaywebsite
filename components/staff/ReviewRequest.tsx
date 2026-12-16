"use client";

import { useState } from "react";
import { Copy, Printer } from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import { reviewRequestMessage, toWhatsAppNumber, whatsappTo } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const occasions = [
  { value: "visa", label: "Visa approved", text: "Congratulations on your visa approval!" },
  { value: "offer", label: "Offer letter / CoE received", text: "Congratulations on your admission!" },
  { value: "class", label: "Finished a class", text: "Congratulations on finishing your class with us!" },
  { value: "ielts", label: "Good IELTS / PTE score", text: "Congratulations on your test score!" },
  { value: "visit", label: "Counselling session", text: "Thank you for visiting Discovery Pathway." },
];

const inputClass =
  "min-h-[44px] w-full rounded-lg border border-ink/15 bg-paper px-4 text-sm focus:border-brass focus:outline-none";

export default function ReviewRequest({ reviewUrl }: { reviewUrl: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState(occasions[0]!.value);

  const text = occasions.find((o) => o.value === occasion)!.text;
  const message = reviewRequestMessage(name, text, reviewUrl);
  const validPhone = toWhatsAppNumber(phone).length >= 10;

  return (
    <div className="rounded-pass border border-ink/10 bg-paper p-6 sm:p-8">
      <h2 className="text-2xl text-ink">Send a review request on WhatsApp</h2>
      <p className="mt-1 text-sm text-ink-60">
        Best moment: right after good news. Fill in the student, press the button, and WhatsApp opens with the message ready.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rr-name" className="mb-1.5 block text-sm font-medium text-ink">Student name</label>
          <input id="rr-name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="e.g. Sita Shrestha" />
        </div>
        <div>
          <label htmlFor="rr-phone" className="mb-1.5 block text-sm font-medium text-ink">WhatsApp number</label>
          <input id="rr-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} placeholder="98XXXXXXXX" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="rr-occasion" className="mb-1.5 block text-sm font-medium text-ink">Occasion</label>
          <select id="rr-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} className={inputClass}>
            {occasions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <pre className="mt-5 whitespace-pre-wrap rounded-lg bg-paper-dim p-4 font-body text-sm text-ink">{message}</pre>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={validPhone ? whatsappTo(phone, message) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!validPhone}
          onClick={(e) => {
            if (!validPhone) {
              e.preventDefault();
              toast.error("Enter the student's WhatsApp number first.");
              return;
            }
            trackEvent("review_request_sent", { occasion });
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white aria-disabled:opacity-50"
        >
          <WhatsAppIcon size={20} /> Open in WhatsApp
        </a>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(message);
            toast.success("Message copied.");
          }}
          className="btn-secondary"
        >
          <Copy size={16} /> Copy message
        </button>
      </div>
    </div>
  );
}

export function PrintPosterButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary">
      <Printer size={18} /> Print the poster
    </button>
  );
}
