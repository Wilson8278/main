import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './resources/en/translation.json';

// Only English is wired up for now. Add ms/zh resources here later.
const resources = {
  en: { translation: en },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  lng: 'en',
  fallbackLng: 'en',
  resources,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
