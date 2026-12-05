import { getRelativeLocaleUrl } from "astro:i18n";
import type { Locale } from "./ui";

/**
 * Resolves a site link for the current page.
 * - "#section" is a home-page anchor: kept bare on the home page, prefixed with the home URL elsewhere.
 * - "page" or "page#hash" is a page path, localized.
 * - null is a page that doesn't exist yet.
 */
export function siteHref(locale: Locale, href: string | null, onHome: boolean) {
  if (href === null) return "#";
  if (href.startsWith("#")) return onHome ? href : `${getRelativeLocaleUrl(locale, "")}${href}`;
  const [path, hash] = href.split("#");
  return getRelativeLocaleUrl(locale, path) + (hash ? `#${hash}` : "");
}
