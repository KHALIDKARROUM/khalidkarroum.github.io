'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { changeTheme, isDarkMode, subscribeToTheme } from '@/lib/theme';

export function ThemeToggle() {
  const darkMode = useSyncExternalStore<boolean | undefined>(
    subscribeToTheme,
    isDarkMode,
    () => undefined,
  );

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      disabled={darkMode === undefined}
      onClick={() => changeTheme(!darkMode)}
    >
      {darkMode ? (
        <Sun size={17} aria-hidden="true" />
      ) : (
        <Moon size={17} aria-hidden="true" />
      )}
    </button>
  );
}
