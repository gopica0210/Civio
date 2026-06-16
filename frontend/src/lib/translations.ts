import type { Language, TranslationKey } from './types';

const translations: Record<Language, TranslationKey> = {
  en: {
    home: 'Home',
    about: 'About',
    contact: 'Contact',
    language: 'Language',
    welcome: 'Welcome to CIVIO',
  },
  hi: {
    home: 'होम',
    about: 'परिचय',
    contact: 'संपर्क',
    language: 'भाषा',
    welcome: 'CIVIO में आपका स्वागत है',
  },
  te: {
    home: 'హోమ్',
    about: 'గురించి',
    contact: 'సంప్రదించండి',
    language: 'భాష',
    welcome: 'CIVIOకు స్వాగతం',
  },
  ta: {
    home: 'முகப்பு',
    about: 'பற்றி',
    contact: 'தொடர்பு',
    language: 'மொழி',
    welcome: 'CIVIOக்கு வரவேற்கிறோம்',
  },
  ka: {
    home: 'ಮನೆ',
    about: 'ಬಗ್ಗೆ',
    contact: 'ಸಂಪರ್ಕಿಸಿ',
    language: 'ಭಾಷೆ',
    welcome: 'CIVIOಗೆ ಸ್ವಾಗತ',
  },
  ml: {
    home: 'ഹോം',
    about: 'കുറിച്ച്',
    contact: 'ബന്ധപ്പെടുക',
    language: 'ഭാഷ',
    welcome: 'CIVIOയിലേക്ക് സ്വാഗതം',
  },
};

export function getTranslation(key: string, language: Language = 'en'): string {
  const keys = key.split('.');
  let value: any = translations[language];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // Fallback to English if translation not found
      value = translations.en;
      for (const fallbackK of keys) {
        if (value && typeof value === 'object' && fallbackK in value) {
          value = value[fallbackK];
        } else {
          return key;
        }
      }
      return value as string;
    }
  }

  return (value as string) || key;
}
