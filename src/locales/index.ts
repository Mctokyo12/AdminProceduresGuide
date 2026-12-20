import fr from './fr.json';
import en from './en.json';
import { useAppStore } from '@/store/useAppStore';

export type Locale = 'fr' | 'en';

const locales = { fr, en };

export function getTranslations(locale: Locale = 'fr') {
  return locales[locale];
}

useAppStore.persist.onFinishHydration((state)=>{
  getTranslations(state.language);
})

