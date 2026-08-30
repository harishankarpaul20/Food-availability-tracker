import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  showDropdown?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', showDropdown = false }) => {
  const { theme, isDark, setTheme, toggleDark } = useTheme();

  if (!showDropdown) {
    return (
      <button
        onClick={toggleDark}
        aria-label="Toggle Theme"
        className={`p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors shadow-sm ${className}`}
      >
        {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
      </button>
    );
  }

  return (
    <div className={`flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 ${className}`}>
      <button
        onClick={() => setTheme('light')}
        className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
          theme === 'light'
            ? 'bg-white text-brand-700 shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
        title="Light Mode"
      >
        <Sun className="w-3.5 h-3.5 text-amber-500" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
          theme === 'dark'
            ? 'bg-slate-900 text-brand-300 shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
        title="Dark Mode"
      >
        <Moon className="w-3.5 h-3.5 text-indigo-400" />
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
          theme === 'system'
            ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-300 shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
        title="System Default"
      >
        <Laptop className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
