"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { getCurrentLanguage } from "@/lib/translate";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (options: Record<string, unknown>, elementId: string) => unknown;
      };
    };
  }
}

/**
 * Google Translate rewrites text nodes, which can make React throw when it later
 * removes or moves those nodes. These guards stop the page from crashing.
 */
function patchDomForTranslation() {
  const proto = Node.prototype as Node & { __dpPatched?: boolean };
  if (proto.__dpPatched) return;
  proto.__dpPatched = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, newNode: T, referenceNode: Node | null): T {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

export default function GoogleTranslate() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (getCurrentLanguage() === "en") return;
    patchDomForTranslation();
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate) return;
      new window.google.translate.TranslateElement(
        { pageLanguage: "en", includedLanguages: "en,ne,ja,ko", autoDisplay: false },
        "google_translate_element"
      );
    };
    setActive(true);
  }, []);

  return (
    <>
      <div id="google_translate_element" className="hidden" aria-hidden />
      {active && (
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
