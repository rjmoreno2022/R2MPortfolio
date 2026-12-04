import { describe, expect, it } from 'vitest';
import { getProfileContent } from '@/content';
import {
  ROLE_FILTER_ORDER,
  countMatchingSkills,
  matchesRoleFilter,
} from '@/lib/filters';

describe('role filters for projects and competency matrix', () => {
  it('matches all items when activeRole is "all"', () => {
    expect(matchesRoleFilter(['dotnet-backend'], 'all')).toBe(true);
    expect(matchesRoleFilter(['fullstack'], 'all')).toBe(true);
  });

  it('filters specific role tags accurately', () => {
    expect(matchesRoleFilter(['dotnet-backend', 'leadership-architecture'], 'dotnet-backend')).toBe(true);
    expect(matchesRoleFilter(['dotnet-backend'], 'fullstack')).toBe(false);
  });

  it('returns non-empty project and skill matches for every role filter in ES and EN', () => {
    for (const locale of ['es', 'en'] as const) {
      const profile = getProfileContent(locale);

      for (const role of ROLE_FILTER_ORDER) {
        const matchingProjects = profile.projects.filter((project) =>
          matchesRoleFilter(project.roleFilterTags, role),
        );
        expect(matchingProjects.length).toBeGreaterThan(0);

        const totalMatchingSkills = profile.skillGroups.reduce(
          (acc, group) => acc + countMatchingSkills(group, role),
          0,
        );
        expect(totalMatchingSkills).toBeGreaterThan(0);
      }
    }
  });
});
