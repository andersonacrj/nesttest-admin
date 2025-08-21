'use client';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json'; import es from './es.json';

let initialized = false;
export function ensureI18n(lang: 'en'|'es'='en') {
  if (!initialized) {
    i18n.use(initReactI18next).init({
      resources: { en: { translation: en }, es: { translation: es } },
      lng: lang, fallbackLng: 'en', interpolation: { escapeValue: false }
    });
    initialized = true;
  } else {
    i18n.changeLanguage(lang);
  }
}
