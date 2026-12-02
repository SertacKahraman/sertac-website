import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';
import { translations, TranslationKey } from '../data/translations';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    toggleLanguage: () => void;
    t: (key: TranslationKey) => string;
    roles: readonly string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        try {
            const saved = localStorage.getItem('portfolio-lang');
            if (saved === 'tr' || saved === 'en') return saved;
        } catch (e) {}
        return 'tr'; // Default Turkish
    });

    useEffect(() => {
        document.documentElement.setAttribute('lang', language);
        try {
            localStorage.setItem('portfolio-lang', language);
        } catch (e) {}
    }, [language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
    };

    const toggleLanguage = () => {
        setLanguageState(prev => (prev === 'tr' ? 'en' : 'tr'));
    };

    const t = (key: TranslationKey): string => {
        const dict = translations[language];
        const val = dict[key];
        if (typeof val === 'string') return val;
        // fallback to tr
        const fallback = translations.tr[key];
        return typeof fallback === 'string' ? fallback : key;
    };

    const roles = translations[language].roles;

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, roles }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within LanguageProvider');
    return context;
};
