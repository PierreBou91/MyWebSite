'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useState } from 'react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  const currentLanguage = languages.find(lang => lang.code === locale);

  const handleLanguageChange = (newLocale: string) => {
    setIsOpen(false);
    
    // Handle dynamic routes by replacing them with their base paths
    let targetPath: '/' | '/about' | '/blog' | '/projects' | '/contact' = '/';
    
    if (pathname.includes('/blog/')) {
      targetPath = '/blog';
    } else if (pathname.includes('/projects/')) {
      targetPath = '/projects';
    } else if (pathname === '/about') {
      targetPath = '/about';
    } else if (pathname === '/contact') {
      targetPath = '/contact';
    } else if (pathname === '/blog') {
      targetPath = '/blog';
    } else if (pathname === '/projects') {
      targetPath = '/projects';
    } else {
      targetPath = '/';
    }
    
    router.replace(targetPath, { locale: newLocale });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <span className="text-lg">{currentLanguage?.flag}</span>
        <span className="hidden sm:inline">{currentLanguage?.name}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`flex items-center space-x-3 w-full px-4 py-2 text-sm transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 ${
                  locale === language.code
                    ? 'text-blue-600 dark:text-blue-400 bg-slate-50 dark:bg-slate-700'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-lg">{language.flag}</span>
                <span>{language.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}