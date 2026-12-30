import { browser } from '$app/environment';
import { fr } from './fr';

export const locales = ['en-US', 'fr-FR'] as const;
export type Locale = (typeof locales)[number];
const storageKey = 'macweb.locale';

function supported(value: string | null): value is Locale {
  return locales.some((locale) => locale === value);
}

class LocaleStore {
  current = $state<Locale>('en-US');

  init() {
    if (!browser) return;
    try {
      const saved = localStorage.getItem(storageKey);
      if (supported(saved)) this.current = saved;
    } catch { /* Storage may be unavailable. */ }
    document.documentElement.lang = this.current;
  }

  set = (locale: Locale) => {
    this.current = locale;
    if (!browser) return;
    document.documentElement.lang = locale;
    try { localStorage.setItem(storageKey, locale); } catch { /* Storage may be unavailable. */ }
  };
}

export const locale = new LocaleStore();

// Use stable English keys and fall back to English for untranslated messages.
export function t(key: string): string {
  return locale.current === 'fr-FR' ? (fr[key] ?? key) : key;
}

export function formatDate(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale.current, options).format(date);
}
