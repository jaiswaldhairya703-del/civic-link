/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from '../types';
import { motion } from 'motion/react';

interface LanguageSelectorProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

const languages: { code: LanguageCode; label: string; icon: string }[] = [
  { code: 'en', label: 'English', icon: '🇺🇸' },
  { code: 'es', label: 'Español', icon: '🇪🇸' },
  { code: 'fr', label: 'Français', icon: '🇫🇷' },
  { code: 'hi', label: 'हिन्दी', icon: '🇮🇳' },
];

export default function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  return (
    <div className="flex gap-2">
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onLanguageChange(lang.code)}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 border ${
            currentLanguage === lang.code
              ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <span>{lang.icon}</span>
          <span className="hidden sm:inline">{lang.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
