'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = (mounted ? resolvedTheme : theme) === 'dark';
  const next = isDark ? 'light' : 'dark';

  return (
    <button
      className="btn btn-outline inline-flex items-center gap-2 h-9 px-3"
      onClick={() => setTheme(next)}
      aria-label="Toggle theme"
      aria-pressed={isDark}
      title={isDark ? 'Switch to light' : 'Switch to dark'}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="hidden sm:inline text-sm">
        {isDark ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
