import Image from 'next/image';
import {
  ArrowDownRight,
  Building2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { FadeUp } from '@/components/ui/FadeUp';
import type { ProfileContent } from '@/content/schema';
import { CV_DOWNLOAD_FILENAME } from '@/lib/utils';

interface HeroSectionProps {
  profile: ProfileContent;
}

const HERO_COPY = {
  es: {
    downloadCv: 'Descargar CV Oficial (PDF)',
    exploreProjects: 'Explorar Proyectos y Casos',
    copyEmail: 'Copiar correo',
    copiedEmail: '¡Correo copiado!',
    githubLabel: 'Perfil GitHub',
    linkedinLabel: 'Perfil LinkedIn',
  },
  en: {
    downloadCv: 'Download Official CV (PDF)',
    exploreProjects: 'Explore Projects & Case Studies',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied!',
    githubLabel: 'GitHub profile',
    linkedinLabel: 'LinkedIn profile',
  },
} as const;

/**
 * Capa 1 (Escaneo de 6 segundos): propuesta de valor, disponibilidad,
 * retrato prioritario y acciones de conversión en 1 clic.
 */
export function HeroSection({ profile }: HeroSectionProps) {
  const labels = HERO_COPY[profile.locale];
  const { basics, metrics, experience, education } = profile;

  const githubHandle = `@${basics.githubUrl.split('/').filter(Boolean).pop() ?? 'GitHub'}`;
  const bankingMetric = metrics[0];
  const bankingCompany = experience[0];
  const mscEducation = education[0];
  const bscEducation = education[1];

  return (
    <section
      id="profile"
      className="relative overflow-x-clip border-b border-border-subtle py-10 sm:py-16 lg:py-20"
    >
      {/* Brillo radial tenue R2M (<10% saturación visual) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-full max-w-4xl -translate-x-1/2 rounded-full opacity-[0.10] blur-3xl"
        style={{ background: 'var(--brand-gradient)' }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <FadeUp>
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary shadow-xs">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-available opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-status-available" />
              </span>
              <span className="truncate sm:whitespace-normal">
                {basics.availabilityBadge}
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.05}>
            <div className="space-y-3">
              <h1
                className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl lg:text-5xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {basics.fullName}
              </h1>
              <p className="text-lg font-medium leading-snug text-brand-indigo sm:text-xl dark:text-brand-violet">
                {basics.subheadline}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {basics.executiveSummary}
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono">
                <MapPin className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                {basics.location}
              </span>
              {basics.workModes.map((mode) => (
                <span
                  key={mode}
                  className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-text-secondary"
                >
                  {mode}
                </span>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={basics.cvPdfPath}
                download={CV_DOWNLOAD_FILENAME}
                className="bg-brand-gradient inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{labels.downloadCv}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <span>{labels.exploreProjects}</span>
                <ArrowDownRight className="h-4 w-4 text-text-secondary" aria-hidden="true" />
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.25}>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <CopyButton
                value={basics.email}
                label={basics.email}
                copiedLabel={labels.copiedEmail}
                ariaLabel={`${labels.copyEmail}: ${basics.email}`}
                className="font-mono text-xs"
              />

              <a
                href={basics.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${labels.githubLabel} (${githubHandle})`}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{githubHandle}</span>
              </a>

              <a
                href={basics.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={labels.linkedinLabel}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </FadeUp>
        </div>

        <div className="lg:col-span-5">
          <FadeUp delay={0.12}>
            <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px]">
              <div className="bg-brand-gradient rounded-3xl p-[1.5px] shadow-xl">
                <div className="relative aspect-square w-full overflow-hidden rounded-[22px] bg-surface">
                  <Image
                    src={basics.heroImagePath}
                    alt={basics.fullName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 420px"
                    className="object-cover object-center"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  />

                  <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#090910]/85 px-3 py-2 text-white backdrop-blur-md">
                      <Building2
                        className="h-4 w-4 shrink-0 text-[#9D4EDD]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                          {bankingMetric?.value} · {bankingCompany?.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#090910]/85 px-3 py-2 text-white backdrop-blur-md">
                      <GraduationCap
                        className="h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                          {bscEducation?.degree} · {mscEducation?.degree}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
