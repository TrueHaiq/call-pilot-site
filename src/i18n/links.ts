import { getRelativeLocaleUrl } from "astro:i18n";
import type { Locale } from "./ui";

/** The web app: every sign-in CTA on the site goes here. */
export const APP_URL = "https://app.callpilot.co.il";

/**
 * Resolves a site link for the current page.
 * - "#section" is a home-page anchor: kept bare on the home page, prefixed with the home URL elsewhere.
 * - "page" or "page#hash" is a page path, localized.
 * - An absolute URL or mailto: link is kept as is.
 * - null is a page that doesn't exist yet.
 */
export function siteHref(locale: Locale, href: string | null, onHome: boolean) {
  if (href === null) return "#";
  if (/^[a-z]+:/i.test(href)) return href;
  if (href.startsWith("#")) return onHome ? href : `${getRelativeLocaleUrl(locale, "")}${href}`;
  const [path, hash] = href.split("#");
  return getRelativeLocaleUrl(locale, path) + (hash ? `#${hash}` : "");
}
