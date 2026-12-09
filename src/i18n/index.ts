import { ui, type UIKey } from './ui';

export const locales = ['en', 'az'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  az: { label: 'Azərbaycanca', short: 'AZ', htmlLang: 'az', ogLocale: 'az_AZ' },
};

/** A string available in every locale. */
export type Localized<T = string> = Record<Locale, T>;

export function t(locale: Locale, key: UIKey): string {
  return ui[locale][key] ?? ui[defaultLocale][key];
}

/** Pick the value for a locale from a localized field. */
export function pick<T>(value: { en: T; az?: T }, locale: Locale): T {
  return value[locale] ?? value.en;
}

/** Build a locale-aware internal path. `path` is the English path, e.g. "/work/". */
export function href(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.endsWith('/') || clean.includes('#') || clean.includes('?') ? clean : `${clean}/`;
  return locale === defaultLocale ? withSlash : `/${locale}${withSlash === '/' ? '/' : withSlash}`;
}

/** Strip the locale prefix from a pathname, returning the English path. */
export function basePath(pathname: string): string {
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (pathname === `/${l}` || pathname === `/${l}/`) return '/';
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

export function localeFromPath(pathname: string): Locale {
  const seg = pathname.split('/')[1];
  return (locales as readonly string[]).includes(seg) ? (seg as Locale) : defaultLocale;
}

export function formatDate(date: Date, locale: Locale): string {
  // Intl's az-AZ month names are reliable in modern runtimes; fall back to ISO if not.
  try {
    return new Intl.DateTimeFormat(locale === 'az' ? 'az-Latn-AZ' : 'en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}
