import { computed, ref } from 'vue';
import frLocale from '../data/locales/fr.json';
import enLocale from '../data/locales/en.json';

export type LocaleId = 'fr' | 'en';
export type LocaleContent = typeof frLocale;

const STORAGE_KEY = 'portfolio-locale';

const LOCALE_BUNDLES: Record<LocaleId, LocaleContent> = {
  fr: frLocale,
  en: enLocale,
};

function detectInitialLocale(): LocaleId {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  const navLang = (window.navigator.language || 'fr').toLowerCase();
  return navLang.startsWith('en') ? 'en' : 'fr';
}

export const currentLocale = ref<LocaleId>(detectInitialLocale());

export function getLocaleContent(locale: LocaleId = currentLocale.value): LocaleContent {
  return LOCALE_BUNDLES[locale] ?? LOCALE_BUNDLES.fr;
}

export function formatMessage(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    key in params ? String(params[key]) : `{${key}}`
  );
}

export function setLocale(next: LocaleId): void {
  if (currentLocale.value === next) return;
  currentLocale.value = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }
}

export function toggleLocale(): void {
  setLocale(currentLocale.value === 'fr' ? 'en' : 'fr');
}

export function useI18n() {
  const content = computed<LocaleContent>(() => LOCALE_BUNDLES[currentLocale.value]);
  const ui = computed(() => content.value.ui);

  return {
    locale: currentLocale,
    content,
    ui,
    setLocale,
    toggleLocale,
    format: formatMessage,
  };
}
