import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppLanguage = 'ar' | 'en' | 'fr';

const STORAGE_KEY = 'sajjalek_lang';

const TRANSLATIONS: Record<AppLanguage, Record<string, string>> = {
  ar: {
    appName: 'سجلك',
    tagline: 'شكايتك.. تتابعها بسهولة',
    settings: 'الإعدادات',
    notifications: 'الإشعارات',
    enabled: 'مفعّلة',
    darkMode: 'الوضع الليلي',
    inDevelopment: 'قيد التطوير',
    language: 'اللغة',
    privacy: 'الخصوصية',
    aboutApp: 'حول التطبيق',
    home: 'الرئيسية',
    help: 'المساعدة',
    newComplaint: 'تقديم شكوى جديدة',
    trackComplaint: 'متابعة الشكوى',
    generalInfo: 'معلومات عامة',
    heroLine1: 'من أجل إدارة',
    heroLine2: 'أكثر استجابة وشفافية',
    back: 'رجوع',
  },
  en: {
    appName: 'Sajjalek',
    tagline: 'Your complaint.. tracked with ease',
    settings: 'Settings',
    notifications: 'Notifications',
    enabled: 'Enabled',
    darkMode: 'Dark Mode',
    inDevelopment: 'In Development',
    language: 'Language',
    privacy: 'Privacy',
    aboutApp: 'About App',
    home: 'Home',
    help: 'Help',
    newComplaint: 'Submit New Complaint',
    trackComplaint: 'Track Complaint',
    generalInfo: 'General Information',
    heroLine1: 'For a more responsive',
    heroLine2: 'and transparent administration',
    back: 'Back',
  },
  fr: {
    appName: 'Sajjalek',
    tagline: 'Votre réclamation.. suivie facilement',
    settings: 'Paramètres',
    notifications: 'Notifications',
    enabled: 'Activées',
    darkMode: 'Mode Sombre',
    inDevelopment: 'En développement',
    language: 'Langue',
    privacy: 'Confidentialité',
    aboutApp: "À propos de l'application",
    home: 'Accueil',
    help: 'Aide',
    newComplaint: 'Déposer une réclamation',
    trackComplaint: 'Suivre une réclamation',
    generalInfo: 'Informations générales',
    heroLine1: 'Pour une administration',
    heroLine2: 'plus réactive et transparente',
    back: 'Retour',
  },
};

type LanguageContextValue = {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved;
    } catch {
      // ignore
    }
    return 'ar';
  });

  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang, dir]);

  const setLang = (next: AppLanguage) => setLangState(next);
  const t = (key: string) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.ar[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
