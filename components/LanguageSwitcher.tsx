'use client';

import { useTranslation } from '@/hooks/useTranslation';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { language, changeLanguage, isLoaded } = useTranslation();

  if (!isLoaded) return null;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage('en')}
        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          language === 'en'
            ? 'bg-accent text-accent-foreground'
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
        }`}
        title="English"
      >
        🇺🇸 EN
      </button>
      <button
        onClick={() => changeLanguage('ru')}
        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          language === 'ru'
            ? 'bg-accent text-accent-foreground'
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
        }`}
        title="Русский"
      >
        🇷🇺 RU
      </button>
    </div>
  );
}
