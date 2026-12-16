"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ChevronDown, Phone, Search } from "lucide-react";
import { primaryNav, type NavSection } from "@/data/navigation";
import { siteConfig, cn } from "@/lib/utils";
import Container from "@/components/ui/Container";
import MobileNav from "@/components/layout/MobileNav";
import SearchOverlay from "@/components/layout/SearchOverlay";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const handleEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  // Close an open dropdown with Escape and return focus to its toggle.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      document.getElementById(`nav-toggle-${openMenu}`)?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const isActive = (item: NavSection) => {
    if (item.href && item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`))) return true;
    return !!item.columns?.some((c) => c.links.some((l) => pathname === l.href));
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] bg-paper/90 backdrop-blur-md transition-shadow duration-300 print:hidden",
          scrolled && "shadow-[0_1px_0_rgba(14,27,43,0.08)]"
        )}
      >
        <Container className="flex h-full items-center justify-between">
          <Link href="/" className="flex items-center" aria-label="Discovery Pathway — home">
            <Image
              src="/images/brand/logo-full-color.png"
              alt="Discovery Pathway"
              width={352}
              height={80}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex" onMouseLeave={handleLeave}>
            {primaryNav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleEnter(item.label)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null);
                }}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href ?? "#"}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "flex items-center rounded-full py-2 text-sm font-medium transition-colors hover:bg-ink/5",
                      item.columns ? "pl-4 pr-1" : "px-4",
                      isActive(item) ? "text-brass-dark" : "text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.columns && (
                    <button
                      type="button"
                      id={`nav-toggle-${item.label}`}
                      aria-expanded={openMenu === item.label}
                      aria-controls={`nav-menu-${item.label}`}
                      aria-label={`${item.label} menu`}
                      onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                      className={cn(
                        "flex h-8 w-7 items-center justify-center rounded-full transition-colors hover:bg-ink/5",
                        isActive(item) ? "text-brass-dark" : "text-ink"
                      )}
                    >
                      <ChevronDown size={14} className={cn("transition-transform", openMenu === item.label && "rotate-180")} />
                    </button>
                  )}
                </div>
                {isActive(item) && (
                  <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brass" />
                )}

                <AnimatePresence>
                  {item.columns && openMenu === item.label && (
                    <motion.div
                      id={`nav-menu-${item.label}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "absolute top-full mt-2 rounded-pass border border-ink/10 bg-paper p-6 shadow-panel",
                        // Size the panel to its content: a one-column menu shouldn't be 640px of empty space.
                        // A menu with a compact two-column list is wider, so anchor it to the left edge.
                        item.columns.some((c) => c.compact)
                          ? cn("left-0", item.columns.length > 2 ? "w-[760px]" : "w-[580px]")
                          : cn(
                              "left-1/2 -translate-x-1/2",
                              item.columns.length > 2 ? "w-[640px]" : item.columns.length === 2 ? "w-[540px]" : "w-[440px]"
                            )
                      )}
                    >
                      <div
                        className={cn(
                          "grid gap-6",
                          item.columns.some((c) => c.compact)
                            ? item.columns.length > 2
                              ? "grid-cols-[1fr_1.6fr_1fr]"
                              : "grid-cols-[1fr_1.6fr]"
                            : item.columns.length > 2
                              ? "grid-cols-3"
                              : item.columns.length === 2 && "grid-cols-2"
                        )}
                      >
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="mono-label mb-3 text-ink-60">{col.heading}</p>
                            <ul
                              className={cn(
                                col.compact
                                  ? "grid grid-cols-2 gap-x-4 gap-y-1"
                                  : (item.columns?.length ?? 0) > 1
                                    ? "space-y-3"
                                    : "grid grid-cols-2 gap-x-6 gap-y-3"
                              )}
                            >
                              {col.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                    onClick={() => setOpenMenu(null)}
                                    className="group -mx-2 block rounded-lg px-2 py-1 transition-colors hover:bg-ink/5"
                                  >
                                    <span
                                      className={cn(
                                        "block text-sm font-semibold group-hover:text-brass-dark",
                                        pathname === link.href ? "text-brass-dark" : "text-ink"
                                      )}
                                    >
                                      {link.label}
                                    </span>
                                    {link.description && (
                                      <span className="block text-xs text-ink-60">{link.description}</span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
            >
              <Search size={18} />
            </button>
            <LanguageSwitcher variant="header" />
            <a
              href={`tel:${siteConfig.phone}`}
              className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink transition-colors hover:bg-ink/5 md:flex lg:hidden 2xl:flex"
            >
              <Phone size={16} />
              <span className="mono-label">{siteConfig.phone}</span>
            </a>
            <Link href="/book" className="btn-primary hidden sm:inline-flex">
              Book Free Consultation
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
