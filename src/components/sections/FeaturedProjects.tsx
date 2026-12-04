'use client';

import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  Locale,
  ProfileContent,
  ProjectCaseStudy,
  RoleFilterTag,
} from '@/content/schema';
import { ROLE_FILTER_ORDER, matchesRoleFilter } from '@/lib/filters';
import { cn } from '@/lib/utils';

interface FeaturedProjectsProps {
  projects: ProjectCaseStudy[];
  roleFilters: ProfileContent['ui']['roleFilters'];
  locale: Locale;
}

const PROJECTS_COPY = {
  es: {
    eyebrow: 'Capa 3 · Ingeniería Verificable',
    heading: 'Proyectos e Ingeniería Destacada',
    subtitle:
      'Sistemas propios construidos con arquitecturas modernas (.NET 10, Clean Architecture, DDD, PostgreSQL/pgvector, TypeScript Monorepo) que complementan mi trayectoria bancaria.',
    filterLabel: 'Filtrar proyectos por enfoque de rol',
    matchingCountSuffix: 'coincidencias',
    featuredBadge: 'Destacado',
    secondaryBadge: 'Evolución Full Stack',
    inspectArchitecture: 'Inspeccionar Arquitectura',
    viewRepo: 'GitHub',
    viewLive: 'Demo',
    problemLabel: 'Problema Resuelto',
    solutionLabel: 'Solución Aplicada',
    architectureSummaryLabel: 'Resumen Arquitectónico',
    architectureLayersLabel: 'Capas y Flujo del Sistema',
    highlightsLabel: 'Decisiones Clave de Ingeniería',
    stackLabel: 'Stack Tecnológico Completo',
    closeModal: 'Cerrar ficha arquitectónica',
    openRepo: 'Ver Repositorio en GitHub',
  },
  en: {
    eyebrow: 'Layer 3 · Verifiable Engineering',
    heading: 'Featured Engineering & Projects',
    subtitle:
      'Production-grade systems built with modern architectures (.NET 10, Clean Architecture, DDD, PostgreSQL/pgvector, TypeScript Monorepo) complementing my banking background.',
    filterLabel: 'Filter projects by target role',
    matchingCountSuffix: 'matches',
    featuredBadge: 'Featured',
    secondaryBadge: 'Full Stack Foundation',
    inspectArchitecture: 'Inspect Architecture',
    viewRepo: 'GitHub',
    viewLive: 'Live',
    problemLabel: 'Problem Statement',
    solutionLabel: 'Engineered Solution',
    architectureSummaryLabel: 'Architecture Overview',
    architectureLayersLabel: 'System Layers & Flow',
    highlightsLabel: 'Key Engineering Decisions',
    stackLabel: 'Complete Tech Stack',
    closeModal: 'Close architecture brief',
    openRepo: 'Open GitHub Repository',
  },
} as const;

/**
 * Showcase de proyectos verificables con filtro por rol y modal accesible
 * para inspección de arquitectura, capas y decisiones de ingeniería.
 */
export function FeaturedProjects({
  projects,
  roleFilters,
  locale,
}: FeaturedProjectsProps) {
  const [activeRole, setActiveRole] = useState<RoleFilterTag>('all');
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const copy = PROJECTS_COPY[locale];
  const featuredProjects = projects.filter((project) => project.featured);
  const secondaryProjects = projects.filter((project) => !project.featured);
  const matchingCount = projects.filter((project) =>
    matchesRoleFilter(project.roleFilterTags, activeRole),
  ).length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border-subtle py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
              {copy.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {copy.heading}
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-xs text-text-secondary">
            <FolderGit2
              className="h-3.5 w-3.5 text-brand-indigo dark:text-brand-violet"
              aria-hidden="true"
            />
            {matchingCount} / {projects.length} {copy.matchingCountSuffix}
          </span>
        </div>

        {/* Barra de filtros por especialidad */}
        <div
          role="group"
          aria-label={copy.filterLabel}
          className="mt-7 flex flex-wrap gap-2"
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

        {/* Grid principal de proyectos estrella */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => {
            const isMatch = matchesRoleFilter(project.roleFilterTags, activeRole);
            const isFilteredDimmed = activeRole !== 'all' && !isMatch;
            const visibleStack = project.techStack.slice(0, 6);
            const remainingStackCount =
              project.techStack.length - visibleStack.length;

            return (
              <article
                key={project.slug}
                className={cn(
                  'flex flex-col justify-between rounded-3xl border bg-surface p-6 transition-all duration-200',
                  isMatch && activeRole !== 'all'
                    ? 'border-brand-indigo/50 bg-surface-elevated/40 shadow-md'
                    : 'border-border-subtle',
                  isFilteredDimmed && 'opacity-45',
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violet/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-indigo dark:text-brand-violet">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {copy.featuredBadge}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted">
                      {project.category.split('·')[0]?.trim()}
                    </span>
                  </div>

                  <h3
                    className="mt-4 text-xl font-bold text-text-primary"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-indigo dark:text-brand-violet">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {project.solution}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4">
                    {project.keyEngineeringHighlights.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-status-available"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                    {remainingStackCount > 0 && (
                      <span className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-muted">
                        +{remainingStackCount}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-brand-indigo/30 bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-brand-indigo hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                    >
                      <Layers
                        className="h-3.5 w-3.5 text-brand-indigo dark:text-brand-violet"
                        aria-hidden="true"
                      />
                      <span>{copy.inspectArchitecture}</span>
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} — ${copy.viewRepo}`}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.viewRepo}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tarjetas secundarias compactas (Travelink) */}
        {secondaryProjects.length > 0 && (
          <div className="mt-6 space-y-4">
            {secondaryProjects.map((project) => {
              const isMatch = matchesRoleFilter(
                project.roleFilterTags,
                activeRole,
              );
              const isFilteredDimmed = activeRole !== 'all' && !isMatch;

              return (
                <article
                  key={project.slug}
                  className={cn(
                    'flex flex-col justify-between gap-5 rounded-2xl border bg-surface p-5 transition-all duration-200 md:flex-row md:items-center',
                    isMatch && activeRole !== 'all'
                      ? 'border-brand-indigo/50 bg-surface-elevated/40'
                      : 'border-border-subtle',
                    isFilteredDimmed && 'opacity-45',
                  )}
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-text-muted">
                        {copy.secondaryBadge}
                      </span>
                      <h3
                        className="text-lg font-bold text-text-primary"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {project.name}
                      </h3>
                      <span className="font-mono text-xs text-text-muted">
                        · {project.category}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-text-secondary">
                      {project.solution}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-brand-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                    >
                      <Layers
                        className="h-3.5 w-3.5 text-brand-indigo dark:text-brand-violet"
                        aria-hidden="true"
                      />
                      <span>{copy.inspectArchitecture}</span>
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} — ${copy.viewRepo}`}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.viewRepo}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal accesible de detalle arquitectónico */}
      <Dialog.Root
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProject(null);
          }
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-5 shadow-2xl focus:outline-none sm:p-7">
            {selectedProject && (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                  <div className="min-w-0 space-y-1.5">
                    <p className="font-mono text-xs text-brand-indigo dark:text-brand-violet">
                      {selectedProject.category}
                    </p>
                    <Dialog.Title
                      className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {selectedProject.name}
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-text-secondary">
                      {selectedProject.tagline}
                    </Dialog.Description>
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label={copy.closeModal}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="mt-5 space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-border-subtle bg-canvas/50 p-4">
                      <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                        {copy.problemLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {selectedProject.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-border-subtle bg-canvas/50 p-4">
                      <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                        {copy.solutionLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-brand-indigo/25 bg-surface-elevated/70 p-4">
                    <h4 className="font-mono text-xs font-medium tracking-wider text-brand-indigo uppercase dark:text-brand-violet">
                      {copy.architectureSummaryLabel}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-text-primary">
                      {selectedProject.architectureSummary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                      {copy.architectureLayersLabel}
                    </h4>
                    <ol className="mt-2.5 space-y-2">
                      {selectedProject.architectureDiagramAsciiOrSteps.map(
                        (step) => (
                          <li
                            key={step}
                            className="rounded-xl border border-border-subtle bg-canvas/60 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-text-primary"
                          >
                            {step}
                          </li>
                        ),
                      )}
                    </ol>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                      {copy.highlightsLabel}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProject.keyEngineeringHighlights.map((item) => (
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

                  <div>
                    <h4 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                      {copy.stackLabel}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-xs text-text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border-subtle pt-4">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-surface"
                      >
                        <span>{copy.viewLive}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-brand-gradient inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                      >
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        <span>{copy.openRepo}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
