'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface LocaleSwitcherProps {
  locale: Locale;
  className?: string;
}

/**
 * Selector bilingüe estático ES | EN que preserva el ancla actual (#section) al cambiar de idioma.
 */
export function LocaleSwitcher({ locale, className }: LocaleSwitcherProps) {
  const [currentHash, setCurrentHash] = useState('');

  useEffect(() => {
    const syncHash = () => {
      setCurrentHash(window.location.hash || '');
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const navLabel =
    locale === 'es' ? 'Seleccionar idioma' : 'Select language';

  return (
    <nav
      aria-label={navLabel}
      className={cn(
        'inline-flex items-center rounded-lg border border-border-subtle bg-surface p-1',
        className,
      )}
    >
      {SUPPORTED_LOCALES.map((targetLocale, index) => {
        const isActive = targetLocale === locale;
        const label = targetLocale.toUpperCase();
        const ariaLabel =
          targetLocale === 'es'
            ? 'Cambiar idioma a Español'
            : 'Switch language to English';

        return (
          <span key={targetLocale} className="inline-flex items-center">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="mx-0.5 text-xs text-text-muted select-none"
              >
                |
              </span>
            )}
            <Link
              href={`/${targetLocale}${currentHash}`}
              hrefLang={targetLocale}
              aria-current={isActive ? 'page' : undefined}
              aria-label={ariaLabel}
              className={cn(
                'rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo',
                isActive
                  ? 'bg-brand-gradient text-white shadow-xs'
                  : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary',
              )}
            >
              {label}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
