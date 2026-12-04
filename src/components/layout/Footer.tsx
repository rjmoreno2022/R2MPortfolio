import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import type { ProfileContent } from '@/content/schema';
import { CV_DOWNLOAD_FILENAME, buildMailtoUrl } from '@/lib/utils';

interface FooterProps {
  profile: ProfileContent;
}

const FOOTER_COPY = {
  es: {
    builtWith:
      'Diseñado y desarrollado con Next.js, TypeScript estricto y Tailwind CSS.',
    quickLinks: 'Navegación rápida',
  },
  en: {
    builtWith:
      'Designed and engineered with Next.js, strict TypeScript, and Tailwind CSS.',
    quickLinks: 'Quick navigation',
  },
} as const;

/**
 * Pie de página ejecutivo con isotipo R2M, anclas rápidas, descarga de CV y créditos técnicos.
 */
export function Footer({ profile }: FooterProps) {
  const copy = FOOTER_COPY[profile.locale];
  const { basics, ui } = profile;

  const links = [
    { href: '#profile', label: ui.nav.profile },
    { href: '#experience', label: ui.nav.experience },
    { href: '#banking-case', label: ui.nav.bankingCase },
    { href: '#projects', label: ui.nav.projects },
    { href: '#stack', label: ui.nav.stack },
    { href: '#education', label: ui.nav.education },
    { href: '#contact', label: ui.nav.contact },
  ];

  return (
    <footer className="border-t border-border-subtle bg-surface/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <span
                className="text-sm font-bold text-text-primary"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {basics.fullName}
              </span>
            </div>
            <p className="text-xs text-text-secondary">
              {basics.currentRoleBadge} · {basics.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
            <a
              href={basics.cvPdfPath}
              download={CV_DOWNLOAD_FILENAME}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.nav.downloadCv}</span>
            </a>

            <a
              href={buildMailtoUrl(basics.email)}
              aria-label={basics.email}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={basics.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={basics.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav
          aria-label={copy.quickLinks}
          className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border-subtle pt-5 print:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col justify-between gap-2 border-t border-border-subtle pt-5 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>{copy.builtWith}</p>
          <p className="font-mono">{basics.shortBrandName} · {basics.email}</p>
        </div>
      </div>
    </footer>
  );
}
