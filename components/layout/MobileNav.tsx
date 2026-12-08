"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { X, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { siteConfig, cn } from "@/lib/utils";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

export default function MobileNav({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  // Start with the section that contains the current page already open.
  const [openSection, setOpenSection] = useState<string | null>(
    () => primaryNav.find((i) => i.columns?.some((c) => c.links.some((l) => l.href === pathname)))?.label ?? null
  );
  const panelRef = useRef<HTMLDivElement>(null);
  // Header passes a new onClose each render; keep the effect below from re-running.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Behave like a dialog: lock page scroll, close on Escape, keep Tab inside, restore focus.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("button")?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return closeRef.current();
      if (e.key !== "Tab" || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        onClick={(e) => e.stopPropagation()}
        className="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-paper shadow-panel"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-5">
          <span className="font-display text-lg text-ink">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-ink/5"
          >
            <X size={22} />
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-5 py-4">
          {primaryNav.map((item) => (
            <div key={item.label} className="border-b border-ink/10 py-1">
              {item.columns ? (
                <>
                  <button
                    type="button"
                    aria-expanded={openSection === item.label}
                    className="flex min-h-[44px] w-full items-center justify-between py-3 text-left text-base font-medium text-ink"
                    onClick={() => setOpenSection(openSection === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${openSection === item.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openSection === item.label && (
                    <div className="pb-3 pl-2">
                      {item.columns.map((col) => (
                        <div key={col.heading} className="mb-3">
                          <p className="mono-label mb-2 text-ink-60">{col.heading}</p>
                          <ul className={col.compact ? "grid grid-cols-2 gap-x-4" : "space-y-1"}>
                            {col.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={onClose}
                                  aria-current={pathname === link.href ? "page" : undefined}
                                  className={cn(
                                    "flex min-h-[44px] items-center py-2 text-sm",
                                    pathname === link.href ? "font-semibold text-brass-dark" : "text-ink/80"
                                  )}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href ?? "#"}
                  onClick={onClose}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn(
                    "flex min-h-[44px] items-center py-3 text-base font-medium",
                    pathname === item.href ? "text-brass-dark" : "text-ink"
                  )}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="space-y-3 border-t border-ink/10 p-5">
          <LanguageSwitcher variant="inline" className="pb-1" />
          <Link href="/contact" onClick={onClose} className="btn-primary w-full">
            Book Free Consultation
          </Link>
          <div className="flex gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="btn-secondary flex-1"
            >
              <Phone size={16} /> Call
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex-1"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
