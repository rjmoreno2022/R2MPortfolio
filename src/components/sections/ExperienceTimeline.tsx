import {
  ArrowUp,
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import type { CompanyExperience, Locale } from '@/content/schema';
import { cn } from '@/lib/utils';

interface ExperienceTimelineProps {
  experience: CompanyExperience[];
  locale: Locale;
}

const SECTION_COPY = {
  es: {
    eyebrow: 'Capa 2 · Trayectoria y Evolución',
    heading: 'Trayectoria Profesional en Banca',
    subtitle:
      'Progresión continua por mérito desde ingeniería de sistemas críticos hasta liderazgo operativo de equipo.',
    currentBadge: 'Rol Actual',
    promotionConnector: 'Promoción Interna',
  },
  en: {
    eyebrow: 'Layer 2 · Career Progression',
    heading: 'Banking & Engineering Experience',
    subtitle:
      'Merit-based progression from core banking software engineering to operational team leadership.',
    currentBadge: 'Current Role',
    promotionConnector: 'Internal Promotion',
  },
} as const;

/**
 * Línea de tiempo agrupada por institución que resalta inequívocamente
 * el ascenso interno de Especialista de Sistemas a Coordinador de Sistemas.
 */
export function ExperienceTimeline({
  experience,
  locale,
}: ExperienceTimelineProps) {
  const copy = SECTION_COPY[locale];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border-subtle py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
            {copy.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {copy.heading}
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {experience.map((company) => (
            <article
              key={company.id}
              className="rounded-3xl border border-border-subtle bg-surface p-5 shadow-xs sm:p-8"
            >
              {/* Cabecera institucional agrupada */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-6">
                <div className="flex items-start gap-3.5">
                  <div className="bg-brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm">
                    <Building2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold text-text-primary sm:text-2xl"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {company.company}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-secondary sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                        {company.industry}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-brand-indigo" aria-hidden="true" />
                        {company.location}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-mono text-xs font-medium text-text-primary">
                  <Calendar className="h-3.5 w-3.5 text-brand-violet" aria-hidden="true" />
                  {company.totalTenure}
                </span>
              </div>

              {/* Roles encadenados cronológicamente (actual -> base) */}
              <ol className="relative mt-8 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-px before:bg-border-subtle sm:before:left-4">
                {company.roles.map((role, index) => (
                  <li key={role.id} className="relative pl-10 sm:pl-12">
                    {/* Nodo de línea de tiempo */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-2 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-2',
                        role.isCurrent
                          ? 'border-status-available bg-status-available/20'
                          : 'border-brand-indigo bg-surface',
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          role.isCurrent ? 'bg-status-available' : 'bg-brand-indigo',
                        )}
                      />
                    </span>

                    <div
                      className={cn(
                        'rounded-2xl border p-5 transition-colors sm:p-6',
                        role.isCurrent
                          ? 'border-brand-indigo/35 bg-surface-elevated/80'
                          : 'border-border-subtle bg-canvas/40',
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {role.isCurrent && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-status-available/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:text-status-available">
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-status-available"
                                  aria-hidden="true"
                                />
                                {copy.currentBadge}
                              </span>
                            )}
                            {role.promotionNote && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-violet/30 bg-brand-violet/10 px-2.5 py-0.5 text-[11px] font-medium text-brand-indigo dark:text-brand-violet">
                                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                                {role.promotionNote}
                              </span>
                            )}
                          </div>

                          <h4
                            className="text-lg font-bold text-text-primary sm:text-xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {role.title}
                          </h4>
                        </div>

                        <span className="rounded-lg border border-border-subtle bg-surface px-3 py-1 font-mono text-xs font-medium text-text-secondary">
                          {role.period}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                        {role.summary}
                      </p>

                      <div
                        className={cn(
                          'mt-5 grid gap-3.5',
                          role.achievements.length > 2
                            ? 'grid-cols-1 md:grid-cols-2'
                            : 'grid-cols-1 md:grid-cols-2',
                        )}
                      >
                        {role.achievements.map((achievement) => (
                          <div
                            key={achievement.category}
                            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-4"
                          >
                            <div>
                              <p
                                className="text-sm font-semibold text-text-primary"
                                style={{ fontFamily: 'var(--font-heading)' }}
                              >
                                {achievement.category}
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                                {achievement.description}
                              </p>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {achievement.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-muted"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Conector visual explícito de ascenso entre rol base y rol actual */}
                    {index === 0 && company.roles.length > 1 && (
                      <div className="mt-5 flex items-center gap-2 text-xs font-medium text-brand-indigo dark:text-brand-violet">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-indigo/25 bg-surface-elevated px-3 py-1 font-mono text-[11px]">
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          {copy.promotionConnector}
                        </span>
                        <span className="h-px flex-1 bg-border-subtle" aria-hidden="true" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
