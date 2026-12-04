import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ProfileContent } from '@/content/schema';

export const CV_DOWNLOAD_FILENAME = 'Rafael-Alejandro-Jimenez-Moreno-CV.pdf';

/**
 * Combina clases condicionales y resuelve conflictos de utilidades Tailwind.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Construye una URL mailto segura con asunto y cuerpo opcionales codificados.
 */
export function buildMailtoUrl(
  email: string,
  subject?: string,
  body?: string,
): string {
  const params = new URLSearchParams();
  if (subject) {
    params.set('subject', subject);
  }
  if (body) {
    params.set('body', body);
  }

  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

/**
 * Formatea un resumen ejecutivo en texto plano listo para copiar al ATS o correo de RRHH.
 */
export function formatRecruiterSummaryText(profile: ProfileContent): string {
  const isSpanish = profile.locale === 'es';
  const { basics, recruiterQuickBrief, education, languages } = profile;
  const englishCredential = languages.find((lang) => lang.id === 'english');
  const msc = education[0];
  const bsc = education[1];

  const lines = [
    `${basics.fullName} (${basics.shortBrandName})`,
    basics.headline,
    `${isSpanish ? 'Ubicación' : 'Location'}: ${basics.location} (${basics.workModes.join(' / ')})`,
    `${isSpanish ? 'Rol actual' : 'Current role'}: ${basics.currentRoleBadge}`,
    englishCredential
      ? `${englishCredential.language}: ${englishCredential.levelBadge}`
      : '',
    msc && bsc
      ? `${isSpanish ? 'Educación' : 'Education'}: ${bsc.degree} · ${msc.degree} (${msc.institution})`
      : '',
    '',
    `${isSpanish ? 'Resumen Ejecutivo' : 'Executive Summary'}:`,
    recruiterQuickBrief.elevatorPitch,
    '',
    `${isSpanish ? 'Roles Objetivo' : 'Target Roles'}: ${recruiterQuickBrief.idealRoles.join(' | ')}`,
    '',
    `${isSpanish ? 'Diferenciadores Clave' : 'Key Differentiators'}:`,
    ...recruiterQuickBrief.keyDifferentiators.map((item) => `- ${item}`),
    '',
    `${isSpanish ? 'Contacto Directo' : 'Direct Contact'}:`,
    `Email: ${basics.email}`,
    `LinkedIn: ${basics.linkedinUrl}`,
    `GitHub: ${basics.githubUrl}`,
  ];

  return lines.filter((line, index, arr) => {
    if (line !== '') return true;
    return index > 0 && arr[index - 1] !== '';
  }).join('\n');
}
