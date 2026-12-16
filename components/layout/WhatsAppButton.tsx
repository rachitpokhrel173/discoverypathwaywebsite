"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessageFor } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.004 29C23.17 29 29 23.17 29 16S23.17 3 16.004 3Zm0 23.62c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.97 1.04 1.06-3.87-.27-.4A10.57 10.57 0 0 1 5.38 16c0-5.86 4.77-10.62 10.63-10.62S26.62 10.14 26.62 16s-4.76 10.62-10.62 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/** WhatsApp chat link with a pre-filled message that matches the current page. */
export default function WhatsAppButton({
  variant = "floating",
  label,
  className,
}: {
  variant?: "floating" | "bar" | "inline";
  label?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const href = whatsappLink(whatsappMessageFor(pathname));
  const onClick = () => trackEvent("whatsapp_click", { page: pathname ?? "/", placement: variant });

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label="Chat with us on WhatsApp"
        className={cn(
          "group flex h-14 items-center justify-end overflow-hidden rounded-full bg-[#25D366] text-white shadow-panel transition-all hover:scale-105",
          className
        )}
      >
        <span className="max-w-0 whitespace-nowrap pl-0 text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[12rem] group-hover:pl-5 group-hover:opacity-100">
          {label ?? "Chat on WhatsApp"}
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center">
          <WhatsAppIcon size={28} />
        </span>
      </a>
    );
  }

  if (variant === "bar") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label="Chat with us on WhatsApp"
        className={cn("flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-white", className)}
      >
        <WhatsAppIcon size={22} />
        {label && <span className="text-sm font-semibold">{label}</span>}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-95",
        className
      )}
    >
      <WhatsAppIcon size={20} />
      {label ?? "Chat on WhatsApp"}
    </a>
  );
}
