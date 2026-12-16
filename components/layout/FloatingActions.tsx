"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/lib/utils";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

// Tablets and desktops. On phones these actions live in the bottom bar (StickyConsultCTA).
export default function FloatingActions() {
  const pathname = usePathname();
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 sm:flex print:hidden">
      {pathname !== "/book" && (
        <Link
          href="/book"
          aria-label="Book a free consultation"
          title="Book a free consultation"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brass text-paper shadow-panel transition-transform hover:scale-105"
        >
          <CalendarCheck size={22} />
        </Link>
      )}
      <WhatsAppButton variant="floating" />
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label="Call Discovery Pathway"
        title={`Call ${siteConfig.phone}`}
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink/10 bg-paper text-ink shadow-panel backdrop-blur transition-transform hover:scale-105"
      >
        <Phone size={20} />
      </a>
      <LanguageSwitcher variant="floating" />
    </div>
  );
}
