import Link from "next/link";
import type { ReactNode } from "react";

/** Inline formatting: **bold** and [links](/path or https://...). */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={key} className="font-semibold text-ink">{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const cls = "font-medium text-brass-dark underline underline-offset-2 hover:text-ink";
      return href!.startsWith("/") ? (
        <Link key={key} href={href!} className={cls}>{label}</Link>
      ) : (
        <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
      );
    }
    return part;
  });
}

/**
 * Minimal markdown for resource articles: ## / # headings, paragraphs, "- " bullet lists,
 * "1. " numbered lists, "> " callouts, **bold** and [links](url).
 */
export function renderMarkdown(content: string) {
  const blocks = content.trim().split(/\n\n+/);

  return blocks.map((block, i) => {
    const key = `b${i}`;
    if (block.startsWith("## ")) {
      return (
        <h2 key={key} className="mt-10 mb-4 text-2xl text-ink first:mt-0">
          {renderInline(block.slice(3), key)}
        </h2>
      );
    }
    if (block.startsWith("# ")) {
      return (
        <h1 key={key} className="mt-10 mb-4 text-3xl text-ink first:mt-0">
          {renderInline(block.slice(2), key)}
        </h1>
      );
    }
    const lines = block.split("\n");
    if (lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={key} className="mb-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink/80 marker:text-brass">
          {lines.map((l, j) => <li key={j}>{renderInline(l.slice(2), `${key}-${j}`)}</li>)}
        </ul>
      );
    }
    if (lines.every((l) => /^\d+\.\s/.test(l))) {
      return (
        <ol key={key} className="mb-5 list-decimal space-y-2 pl-5 text-base leading-relaxed text-ink/80 marker:font-semibold marker:text-brass-dark">
          {lines.map((l, j) => <li key={j}>{renderInline(l.replace(/^\d+\.\s/, ""), `${key}-${j}`)}</li>)}
        </ol>
      );
    }
    if (lines.every((l) => l.startsWith("> "))) {
      return (
        <div key={key} className="mb-6 rounded-pass border-l-4 border-brass bg-brass/5 px-5 py-4 text-base leading-relaxed text-ink">
          {renderInline(lines.map((l) => l.slice(2)).join(" "), key)}
        </div>
      );
    }
    return (
      <p key={key} className="mb-5 text-base leading-relaxed text-ink/80">
        {renderInline(block, key)}
      </p>
    );
  });
}
