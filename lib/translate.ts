/**
 * Whole-site translation through Google Translate.
 * English is the source language; choosing another language sets Google's
 * `googtrans` cookie and reloads, and Google translates every page from then on.
 */
export const languages = [
  { code: "en", label: "English", short: "EN" },
  { code: "ne", label: "नेपाली", short: "NE" },
  { code: "ja", label: "日本語", short: "JA" },
  { code: "ko", label: "한국어", short: "KO" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export function getCurrentLanguage(): LanguageCode {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z-]+)/i);
  const code = match?.[1] as LanguageCode | undefined;
  return code && languages.some((l) => l.code === code) ? code : "en";
}

function writeCookie(value: string, expires?: string) {
  const host = window.location.hostname;
  const parts = host.split(".");
  // Google may read the cookie on the bare host or on the parent domain: set both.
  const domains = [undefined, host, parts.length > 2 ? `.${parts.slice(-3).join(".")}` : `.${host}`];
  for (const domain of domains) {
    document.cookie =
      `googtrans=${value}; path=/` + (domain ? `; domain=${domain}` : "") + (expires ? `; expires=${expires}` : "");
  }
}

export function setLanguage(code: LanguageCode) {
  if (code === "en") {
    writeCookie("", "Thu, 01 Jan 1970 00:00:00 GMT");
  } else {
    writeCookie(`/en/${code}`);
  }
  window.location.reload();
}
