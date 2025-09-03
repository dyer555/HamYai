// src/plugins/i18n.js
import { createI18n } from 'vue-i18n';

// Import our messages
import en from '../locales/en.json';
import th from '../locales/th.json';

// Get user's preferred language from localStorage or default to 'th'
const savedLocale = localStorage.getItem('user-locale') || 'th';

const i18n = createI18n({
  legacy: false, // Use Composition API
  locale: savedLocale, // Set initial locale
  fallbackLocale: 'en', // Fallback to English if translation is missing
  messages: {
    en,
    th
  }
});

export default i18n;