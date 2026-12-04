'use client';

import * as Dialog from '@radix-ui/react-dialog';
import {
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  Languages,
  Linkedin,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { CopyButton } from '@/components/ui/CopyButton';
import type { ProfileContent } from '@/content/schema';
import {
  CV_DOWNLOAD_FILENAME,
  formatRecruiterSummaryText,
} from '@/lib/utils';

interface RecruiterQuickModalProps {
  profile: ProfileContent;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MODAL_LABELS = {
  es: {
    close: 'Cerrar resumen ejecutivo',
    locationLabel: 'Ubicación y Modalidad',
    experienceLabel: 'Experiencia',
    currentRoleLabel: 'Rol Actual',
    educationLabel: 'Formación Académica',
    englishLabel: 'Idioma Inglés',
    idealRolesTitle: 'Roles Objetivo',
    differentiatorsTitle: 'Diferenciadores Clave',
    downloadCv: 'Descargar CV (PDF)',
    copySummary: 'Copiar Resumen para RRHH',
    copiedSummary: '¡Resumen copiado!',
    copyEmail: 'Copiar Email',
    copiedEmail: '¡Correo copiado!',
    linkedin: 'Abrir LinkedIn',
  },
  en: {
    close: 'Close executive brief',
    locationLabel: 'Location & Availability',
    experienceLabel: 'Experience',
    currentRoleLabel: 'Current Role',
    educationLabel: 'Academic Background',
    englishLabel: 'English Proficiency',
    idealRolesTitle: 'Target Roles',
    differentiatorsTitle: 'Key Differentiators',
    downloadCv: 'Download CV (PDF)',
    copySummary: 'Copy HR Summary',
    copiedSummary: 'Summary copied!',
    copyEmail: 'Copy Email',
    copiedEmail: 'Email copied!',
    linkedin: 'Open LinkedIn',
  },
} as const;

/**
 * Modal ejecutivo "Resumen en 60s" accesible mediante clic o atajo Ctrl+K / Cmd+K.
 */
export function RecruiterQuickModal({
  profile,
  open,
  onOpenChange,
}: RecruiterQuickModalProps) {
  const labels = MODAL_LABELS[profile.locale];
  const { basics, recruiterQuickBrief, metrics, education, languages } = profile;

  const summaryText = formatRecruiterSummaryText(profile);
  const experienceMetric = metrics[0];
  const mscItem = education[0];
  const bscItem = education[1];
  const englishItem = languages.find((lang) => lang.id === 'english') ?? languages[1];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby="recruiter-brief-description"
          className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-5 shadow-2xl sm:p-7 focus:outline-none"
        >
          <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <BrandLogo size="sm" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-xs text-brand-violet">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {recruiterQuickBrief.title}
                </span>
              </div>
              <Dialog.Title
                className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {basics.fullName}
              </Dialog.Title>
              <Dialog.Description
                id="recruiter-brief-description"
                className="text-sm text-text-secondary"
              >
                {basics.headline}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={labels.close}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <div className="mt-5 space-y-5">
            <p className="rounded-xl border border-border-subtle bg-surface-elevated p-4 text-sm leading-relaxed text-text-secondary">
              {recruiterQuickBrief.elevatorPitch}
            </p>

            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border-subtle bg-canvas/50 p-3.5">
                <dt className="flex items-center gap-2 font-mono text-xs text-text-muted">
                  <MapPin className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                  {labels.locationLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  {basics.location} · {basics.workModes.join(' / ')}
                </dd>
              </div>

              <div className="rounded-xl border border-border-subtle bg-canvas/50 p-3.5">
                <dt className="flex items-center gap-2 font-mono text-xs text-text-muted">
                  <Briefcase className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                  {labels.experienceLabel} · {labels.currentRoleLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  {experienceMetric?.value} · {basics.currentRoleBadge}
                </dd>
              </div>

              <div className="rounded-xl border border-border-subtle bg-canvas/50 p-3.5">
                <dt className="flex items-center gap-2 font-mono text-xs text-text-muted">
                  <GraduationCap className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                  {labels.educationLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  {bscItem?.degree} & {mscItem?.degree} ({mscItem?.institution})
                </dd>
              </div>

              <div className="rounded-xl border border-border-subtle bg-canvas/50 p-3.5">
                <dt className="flex items-center gap-2 font-mono text-xs text-text-muted">
                  <Languages className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                  {labels.englishLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  {englishItem?.levelBadge}
                </dd>
              </div>
            </dl>

            <div>
              <h3 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                {labels.idealRolesTitle}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {recruiterQuickBrief.idealRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1 text-xs font-medium text-text-primary"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                {labels.differentiatorsTitle}
              </h3>
              <ul className="mt-2 space-y-2">
                {recruiterQuickBrief.keyDifferentiators.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-available"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
              <a
                href={basics.cvPdfPath}
                download={CV_DOWNLOAD_FILENAME}
                className="bg-brand-gradient inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{labels.downloadCv}</span>
              </a>

              <CopyButton
                value={summaryText}
                label={labels.copySummary}
                copiedLabel={labels.copiedSummary}
              />

              <CopyButton
                value={basics.email}
                label={labels.copyEmail}
                copiedLabel={labels.copiedEmail}
              />

              <a
                href={basics.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <Linkedin className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                <span>{labels.linkedin}</span>
                <ExternalLink className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
