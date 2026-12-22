export const DEFAULT_LOCALE = 'en';

export const LOCALES = ['en', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];

/**
 * Builds a site-relative path for a locale.
 *
 * The default locale lives at the root so the canonical URLs stay short.
 * Adding a translation later only ever prefixes; it never rewrites what
 * already exists, so existing links and search results keep working.
 */
export function localizedPath(path: string, locale: Locale = DEFAULT_LOCALE): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }

  return normalized === '/' ? `/${locale}/` : `/${locale}${normalized}`;
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
