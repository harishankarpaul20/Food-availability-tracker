import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleDark: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return storageService.getItem<ThemeMode>(storageService.KEYS.THEME, 'light');
  });

  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    let darkActive = false;

    if (theme === 'system') {
      darkActive = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } else {
      darkActive = theme === 'dark';
    }

    setIsDark(darkActive);

    if (darkActive) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    storageService.setItem(storageService.KEYS.THEME, theme);
  }, [theme]);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
  };

  const toggleDark = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, setTheme, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
