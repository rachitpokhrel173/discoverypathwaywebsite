"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/utils";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

// Phones only: one bottom bar holds every quick action (book, WhatsApp, call),
// so floating buttons don't pile up over the page.
export default function StickyConsultCTA() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onContactPage = pathname === "/contact" || pathname === "/book";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-ink/10 bg-paper/95 px-4 py-3 backdrop-blur-md sm:hidden print:hidden"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          {!onContactPage && (
            <Link href="/book" className="btn-primary min-w-0 flex-1">
              Book Free Consultation
            </Link>
          )}
          <WhatsAppButton
            variant="bar"
            label={onContactPage ? "WhatsApp" : undefined}
            className={onContactPage ? "flex-1" : "w-12 px-0"}
          />
          <a
            href={`tel:${siteConfig.phone}`}
            aria-label="Call Discovery Pathway"
            className={
              onContactPage
                ? "btn-secondary flex-1"
                : "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink"
            }
          >
            <Phone size={18} />
            {onContactPage && "Call"}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
