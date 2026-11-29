import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { LanguageMode } from '../../shared/types.ts';

type ThemeMode = 'light' | 'dark';

interface ReaderContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  fontScale: number;
  increaseFont: () => void;
  decreaseFont: () => void;
  resetFont: () => void;
  langMode: LanguageMode;
  setLangMode: (mode: LanguageMode) => void;
}

const ReaderContext = createContext<ReaderContextValue | null>(null);

const THEME_KEY = 'sociology_thinkers_theme';
const FONT_KEY = 'sociology_thinkers_font_scale';
const LANG_KEY = 'sociology_thinkers_lang_mode';

export function ReaderProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'light';
  });

  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(FONT_KEY));
      if (!Number.isNaN(saved) && saved >= 0.85 && saved <= 1.35) return saved;
    } catch {
      // Ignore storage failures
    }
    return 1;
  });

  const [langMode, setLangModeState] = useState<LanguageMode>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'bilingual' || saved === 'en' || saved === 'bn') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'bilingual';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_KEY, String(fontScale));
    } catch {
      // Ignore storage failures
    }
  }, [fontScale]);

  const setLangMode = (mode: LanguageMode) => {
    setLangModeState(mode);
    try {
      localStorage.setItem(LANG_KEY, mode);
    } catch {
      // Ignore storage failures
    }
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const increaseFont = () => setFontScale((prev) => Math.min(1.32, Number((prev + 0.08).toFixed(2))));
  const decreaseFont = () => setFontScale((prev) => Math.max(0.86, Number((prev - 0.08).toFixed(2))));
  const resetFont = () => setFontScale(1);

  return (
    <ReaderContext.Provider
      value={{
        theme,
        toggleTheme,
        fontScale,
        increaseFont,
        decreaseFont,
        resetFont,
        langMode,
        setLangMode,
      }}
    >
      {children}
    </ReaderContext.Provider>
  );
}

export function useReader(): ReaderContextValue {
  const ctx = useContext(ReaderContext);
  if (!ctx) {
    throw new Error('useReader must be used inside ReaderProvider');
  }
  return ctx;
}
