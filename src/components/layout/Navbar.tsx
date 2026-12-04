'use client';

import { useEffect, useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Download, Menu, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { LocaleSwitcher } from '@/components/ui/LocaleSwitcher';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { ProfileContent } from '@/content/schema';
import { CV_DOWNLOAD_FILENAME, cn } from '@/lib/utils';

interface NavbarProps {
  profile: ProfileContent;
  onOpenQuickModal: () => void;
}

const SECTION_IDS = [
  'profile',
  'experience',
  'banking-case',
  'projects',
  'stack',
  'education',
  'contact',
] as const;

type SectionId = (typeof SECTION_IDS)[number];

/**
 * Barra de navegación persistente con detección de sección activa,
 * acceso 1-clic al CV, Resumen 60s (⌘K/Ctrl+K), tema e idioma.
 */
export function Navbar({ profile, onOpenQuickModal }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('profile');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isSpanish = profile.locale === 'es';
  const nameTokens = profile.basics.fullName.split(' ');
  const shortDisplayName = [nameTokens[0], nameTokens[2]]
    .filter(Boolean)
    .join(' ');

  const navItems = useMemo(
    () => [
      { id: 'profile' as const, label: profile.ui.nav.profile },
      { id: 'experience' as const, label: profile.ui.nav.experience },
      { id: 'banking-case' as const, label: profile.ui.nav.bankingCase },
      { id: 'projects' as const, label: profile.ui.nav.projects },
      { id: 'stack' as const, label: profile.ui.nav.stack },
      { id: 'education' as const, label: profile.ui.nav.education },
      { id: 'contact' as const, label: profile.ui.nav.contact },
    ],
    [profile.ui.nav],
  );

  // Resalta la sección visible usando IntersectionObserver sobre secciones existentes en el DOM
  useEffect(() => {
    const observedElements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (observedElements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.4, 0.7],
      },
    );

    observedElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  const mobileMenuLabel = isSpanish ? 'Abrir menú de navegación' : 'Open navigation menu';
  const mobileCloseLabel = isSpanish ? 'Cerrar menú' : 'Close menu';
  const navAriaLabel = isSpanish ? 'Navegación principal' : 'Primary navigation';

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href={`/${profile.locale}`}
          className="inline-flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
        >
          <BrandLogo size="sm" priority />
          <span
            className="hidden truncate text-sm font-bold tracking-tight text-text-primary sm:inline"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {shortDisplayName}
          </span>
        </Link>

        <nav
          aria-label={navAriaLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo',
                  isActive
                    ? 'bg-surface-elevated text-text-primary'
                    : 'text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary',
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuickModal}
            className="hidden items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-text-primary transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-violet" aria-hidden="true" />
            <span>{profile.ui.nav.quickBriefButton}</span>
            <kbd className="rounded border border-border-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
              ⌘K
            </kbd>
          </button>

          <LocaleSwitcher locale={profile.locale} />

          <div className="hidden sm:block">
            <ThemeToggle locale={profile.locale} />
          </div>

          <a
            href={profile.basics.cvPdfPath}
            download={CV_DOWNLOAD_FILENAME}
            className="bg-brand-gradient inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{profile.ui.nav.downloadCv}</span>
          </a>

          <Dialog.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={mobileMenuLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-primary transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs lg:hidden" />
              <Dialog.Content className="fixed top-0 right-0 z-50 flex h-full w-80 max-w-[85vw] flex-col justify-between border-l border-border-subtle bg-surface p-5 shadow-2xl focus:outline-none lg:hidden">
                <div>
                  <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                    <BrandLogo size="sm" />
                    <Dialog.Title className="sr-only">
                      {navAriaLabel}
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                      {profile.basics.headline}
                    </Dialog.Description>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label={mobileCloseLabel}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav
                    aria-label={navAriaLabel}
                    className="mt-5 flex flex-col gap-1.5"
                  >
                    {navItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="space-y-3 border-t border-border-subtle pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenQuickModal();
                      }}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-surface-elevated px-3 text-sm font-medium text-text-primary"
                    >
                      <Sparkles
                        className="h-4 w-4 text-brand-violet"
                        aria-hidden="true"
                      />
                      <span>{profile.ui.nav.quickBriefButton}</span>
                    </button>
                    <ThemeToggle locale={profile.locale} className="h-11 w-11" />
                  </div>

                  <a
                    href={profile.basics.cvPdfPath}
                    download={CV_DOWNLOAD_FILENAME}
                    className="bg-brand-gradient flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white shadow-sm"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{profile.ui.nav.downloadCv}</span>
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
