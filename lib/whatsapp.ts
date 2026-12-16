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

/**
 * Turn a phone number as students type it ("98XXXXXXXX", "+977-98...", "0098...") into
 * the digits wa.me expects. Nepali mobiles (10 digits starting with 9) get the 977 prefix.
 */
export function toWhatsAppNumber(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("9")) digits = `977${digits}`;
  return digits;
}

/** wa.me link that opens a chat with a student's number, with a message ready to send. */
export function whatsappTo(phone: string, message: string) {
  return `https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(message)}`;
}

/** The message staff send to ask a happy student for a Google review. */
export function reviewRequestMessage(name: string, occasion: string, reviewUrl: string) {
  const first = name.trim().split(/\s+/)[0] || "there";
  return `Namaste ${first}! ${occasion} 🎉\n\nIf Discovery Pathway helped you, could you leave us a quick Google review? It takes one minute and helps other students in Kavre find us:\n${reviewUrl}\n\nThank you!\nDiscovery Pathway, Banepa`;
}
