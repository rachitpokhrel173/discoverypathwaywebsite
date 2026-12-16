import { siteConfig } from "@/lib/utils";

/** wa.me link to the office WhatsApp, optionally with a pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

const countryNames: Record<string, string> = {
  "south-korea": "South Korea",
  japan: "Japan",
  australia: "Australia",
  "united-kingdom": "the UK",
  canada: "Canada",
  usa: "the USA",
  germany: "Germany",
  finland: "Finland",
  "new-zealand": "New Zealand",
  ireland: "Ireland",
  france: "France",
  netherlands: "the Netherlands",
  sweden: "Sweden",
  denmark: "Denmark",
  malta: "Malta",
  cyprus: "Cyprus",
};

const classNames: Record<string, string> = {
  ielts: "IELTS",
  pte: "PTE",
  japanese: "Japanese language",
  korean: "Korean language",
};

/** The opening message that fits the page the visitor is on. */
export function whatsappMessageFor(pathname: string | null): string {
  const hi = "Hi Discovery Pathway,";
  const path = pathname ?? "/";

  const country = countryNames[path.match(/^\/destinations\/([^/]+)/)?.[1] ?? ""];
  if (country) return `${hi} I'd like to know about studying in ${country}.`;
  const course = classNames[path.match(/^\/classes\/([^/]+)/)?.[1] ?? ""];
  if (course) return `${hi} I'd like to join your ${course} class.`;
  if (path.startsWith("/partner-universities")) {
    return `${hi} I'd like to apply to one of your partner universities in South Korea.`;
  }
  if (path.startsWith("/tools/eligibility")) return `${hi} I'd like help checking my study abroad eligibility.`;
  if (path.startsWith("/tools/document-checklist")) return `${hi} I have a question about my visa documents.`;
  if (path.startsWith("/book")) return `${hi} I'd like to book a free counselling session.`;
  if (path.startsWith("/ielts-practice") || path.startsWith("/classes")) return `${hi} I'd like to know about your classes.`;
  return `${hi} I'd like to know about studying abroad.`;
}
