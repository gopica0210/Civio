export type Language = 'en' | 'hi' | 'te' | 'ta' | 'ka' | 'ml';

export interface TranslationKey {
  [key: string]: string | TranslationKey;
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}
