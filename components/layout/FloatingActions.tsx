"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/lib/utils";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

// Tablets and desktops. On phones these actions live in the bottom bar (StickyConsultCTA).
export default function FloatingActions() {
  const pathname = usePathname();
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 sm:flex">
      {pathname !== "/contact" && (
        <Link
          href="/contact"
          aria-label="Book a free consultation"
          title="Book a free consultation"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brass text-paper shadow-panel transition-transform hover:scale-105"
        >
          <CalendarCheck size={22} />
        </Link>
      )}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-route text-paper shadow-panel transition-transform hover:scale-105"
      >
        <MessageCircle size={22} />
      </a>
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
