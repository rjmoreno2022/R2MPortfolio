'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  locale: Locale;
  className?: string;
}

/**
 * Conmutador accesible entre Dark Executive y Light Editorial.
 */
export function ThemeToggle({ locale, className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === 'dark' : true;

  const ariaLabel =
    locale === 'es'
      ? isDark
        ? 'Cambiar a tema claro'
        : 'Cambiar a tema oscuro'
      : isDark
        ? 'Switch to light theme'
        : 'Switch to dark theme';

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle',
        'bg-surface text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo',
        className,
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )
      ) : (
        <Sun className="h-4 w-4 opacity-70" aria-hidden="true" />
      )}
    </button>
  );
}
