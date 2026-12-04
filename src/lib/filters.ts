import type { RoleFilterTag, SkillGroup } from '@/content/schema';

export const ROLE_FILTER_ORDER: readonly RoleFilterTag[] = [
  'all',
  'dotnet-backend',
  'fullstack',
  'leadership-architecture',
] as const;

/**
 * Determina si una lista de etiquetas de rol coincide con el filtro activo.
 */
export function matchesRoleFilter(
  tags: readonly RoleFilterTag[],
  activeRole: RoleFilterTag,
): boolean {
  if (activeRole === 'all') {
    return true;
  }
  return tags.includes(activeRole);
}

/**
 * Cuenta cuántas competencias de un dominio coinciden con el rol seleccionado.
 */
export function countMatchingSkills(
  group: SkillGroup,
  activeRole: RoleFilterTag,
): number {
  return group.skills.filter((skill) =>
    matchesRoleFilter(skill.relevantFor, activeRole),
  ).length;
}
