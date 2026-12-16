import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export const siteConfig = {
  name: "Discovery Pathway",
  tagline: "Turning paperwork into possibilities.",
  description:
    "Discovery Pathway is a Banepa-based international education consultancy helping Nepali students study in South Korea, Japan, Australia, the UK, Canada, the USA, Germany, and Finland — with visa guidance, university admissions, test preparation, and end-to-end support.",
  url: "https://www.discoverypathway.edu.np",
  phone: "+977-011-665659",
  whatsapp: "9779851345539",
  email: "info@discoverypathway.edu.np",
  address: "Tindobato Margh, Banepa-8, Kavrepalanchok, Nepal",
  /** Google Maps listing for the office ("Discovery Pathway Pvt. Ltd."). */
  mapUrl: "https://maps.app.goo.gl/fMrWnFMxoRQWJLds6",
  /** Where "See our Google reviews" points, and what the review QR poster (/staff/reviews) opens.
   *  Best: the direct "write a review" link from Google Business Profile → "Ask for reviews". The Maps listing shows the reviews;
   *  swap in the direct reviews link from Google Business Profile if you have it. */
  googleReviewsUrl: "https://maps.app.goo.gl/fMrWnFMxoRQWJLds6",
  /** Embeddable map pinned on the office. */
  mapEmbedUrl: "https://www.google.com/maps?q=Discovery+Pathway+Pvt.+Ltd.+@27.630841,85.5190126&z=17&output=embed",
  /** Official ECAN member directory listing: third-party proof of membership. */
  ecanProfileUrl: "https://ecan.org.np/our-members/726",
  social: {
    facebook: "https://www.facebook.com/discoveryconsultancybanepa",
    instagram: "https://instagram.com/discovery.pathway",
    tiktok: "https://www.tiktok.com/@discoverybanepa",
  },
  stats: {
    visasApproved: 849,
    successRate: 97.9,
    universityPartners: 50,
    destinations: 16,
    yearsActive: 4,
  },
};
export const countryCodeBySlug: Record<string, string> = {
  "south-korea": "kr",
  japan: "jp",
  australia: "au",
  "united-kingdom": "gb",
  canada: "ca",
  usa: "us",
  germany: "de",
  finland: "fi",
  "new-zealand": "nz",
  ireland: "ie",
  france: "fr",
  netherlands: "nl",
  sweden: "se",
  denmark: "dk",
  malta: "mt",
  cyprus: "cy",
};
 
export function getCountryCode(slug: string): string {
  return countryCodeBySlug[slug] ?? "un"; // "un" = flagcdn's generic/UN placeholder
}