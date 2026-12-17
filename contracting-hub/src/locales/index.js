import { createI18n } from 'vue-i18n';
import ar from './ar.json';
import en from './en.json';

const savedLocale = localStorage.getItem('locale') || 'ar';

export const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'ar',
  messages: {
    ar,
    en
  }
});

export function applyDirection(locale) {
  const html = document.documentElement;
  html.lang = locale;
  html.dir = locale === 'ar' ? 'rtl' : 'ltr';
}

applyDirection(savedLocale);