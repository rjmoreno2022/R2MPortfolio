'use client';

import { useState } from 'react';
import {
  Code2,
  Database,
  Layout,
  Server,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type {
  Locale,
  ProfileContent,
  RoleFilterTag,
  SkillGroup,
} from '@/content/schema';
import {
  ROLE_FILTER_ORDER,
  countMatchingSkills,
  matchesRoleFilter,
} from '@/lib/filters';
import { cn } from '@/lib/utils';

interface SkillsArchitectureMatrixProps {
  skillGroups: SkillGroup[];
  roleFilters: ProfileContent['ui']['roleFilters'];
  locale: Locale;
}

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  'backend-dotnet': Server,
  'frontend-mobile': Layout,
  'databases-persistence': Database,
  'devops-quality-ai': Workflow,
};

const MATRIX_COPY = {
  es: {
    eyebrow: 'Stack & Dominios de Ingeniería',
    heading: 'Matriz de Competencias por Dominio',
    subtitle:
      'Tecnologías organizadas por dominio arquitectónico y contexto real de producción — sin barras ni porcentajes arbitrarios.',
    filterPrompt: 'Filtrar según el perfil que buscas contratar:',
    relevantLabel: 'relevantes',
  },
  en: {
    eyebrow: 'Engineering Domains & Stack',
    heading: 'Domain-Based Competency Matrix',
    subtitle:
      'Technologies grouped by engineering domain and real production context—without arbitrary percentage bars.',
    filterPrompt: 'Filter by the role you are hiring for:',
    relevantLabel: 'relevant',
  },
} as const;

/**
 * Matriz de competencias agrupadas por dominio arquitectónico y filtrables por rol,
 * cumpliendo la prohibición estricta de barras de porcentaje falsas.
 */
export function SkillsArchitectureMatrix({
  skillGroups,
  roleFilters,
  locale,
}: SkillsArchitectureMatrixProps) {
  const [activeRole, setActiveRole] = useState<RoleFilterTag>('all');
  const copy = MATRIX_COPY[locale];

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-t border-border-subtle py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
            {copy.eyebrow}
          </p>
          <h2
            id="stack-heading"
            className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {copy.heading}
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-7 space-y-2.5">
          <p className="font-mono text-xs text-text-muted">{copy.filterPrompt}</p>
          <div
            role="group"
            aria-label={copy.filterPrompt}
            className="flex flex-wrap gap-2"
          >
            {ROLE_FILTER_ORDER.map((roleKey) => {
              const isActive = activeRole === roleKey;
              return (
                <button
                  key={roleKey}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveRole(roleKey)}
                  className={cn(
                    'inline-flex min-h-10 items-center rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo',
                    isActive
                      ? 'bg-brand-gradient border-transparent text-white shadow-sm'
                      : 'border-border-subtle bg-surface text-text-secondary hover:bg-surface-elevated hover:text-text-primary',
                  )}
                >
                  {roleFilters[roleKey]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {skillGroups.map((group) => {
            const DomainIcon = DOMAIN_ICONS[group.id] ?? Code2;
            const matchCount = countMatchingSkills(group, activeRole);

            return (
              <article
                key={group.id}
                className="flex flex-col rounded-3xl border border-border-subtle bg-surface p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-brand-indigo dark:text-brand-violet">
                      <DomainIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3
                        className="text-base font-bold text-text-primary sm:text-lg"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {group.domain}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted">
                    {matchCount}/{group.skills.length} {copy.relevantLabel}
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.skills.map((skill) => {
                    const isRelevant = matchesRoleFilter(
                      skill.relevantFor,
                      activeRole,
                    );
                    const isHighlighted = activeRole !== 'all' && isRelevant;
                    const isDimmed = activeRole !== 'all' && !isRelevant;

                    return (
                      <li
                        key={skill.name}
                        className={cn(
                          'rounded-xl border px-3.5 py-2.5 transition-all duration-200',
                          isHighlighted
                            ? 'border-brand-indigo/40 bg-surface-elevated'
                            : 'border-border-subtle bg-canvas/40',
                          isDimmed && 'opacity-40',
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={cn(
                              'h-1.5 w-1.5 shrink-0 rounded-full',
                              isHighlighted
                                ? 'bg-status-available'
                                : 'bg-brand-indigo dark:bg-brand-violet',
                            )}
                          />
                          <p className="font-mono text-xs font-semibold text-text-primary">
                            {skill.name}
                          </p>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                          {skill.contextNote}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
