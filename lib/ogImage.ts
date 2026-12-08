import { existsSync } from "node:fs";
import { join } from "node:path";

const FALLBACK = "/images/og-image.jpg";

/**
 * Server-only: returns the image path if the file exists in /public, otherwise the
 * site-wide share image. Keeps Facebook/WhatsApp previews working when a page's own
 * image hasn't been added yet.
 */
export function ogImage(path: string | undefined): string {
  if (path && existsSync(join(process.cwd(), "public", path))) return path;
  return FALLBACK;
}
