import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ProfileContentSchema,
  getProfileContent,
  profileEn,
  profileEs,
} from '@/content';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function resolvePublicFile(publicRoutePath: string): string {
  return path.join(PUBLIC_DIR, publicRoutePath.replace(/^\/+/, ''));
}

describe('ProfileContent Zod validation & ES/EN integrity', () => {
  it('validates both Spanish and English profiles against ProfileContentSchema', () => {
    expect(() => ProfileContentSchema.parse(profileEs)).not.toThrow();
    expect(() => ProfileContentSchema.parse(profileEn)).not.toThrow();
  });

  it('returns matching locale content via getProfileContent()', () => {
    expect(getProfileContent('es').locale).toBe('es');
    expect(getProfileContent('en').locale).toBe('en');
  });

  it('maintains strict 1:1 structural parity between ES and EN', () => {
    expect(profileEs.metrics.map((m) => m.id)).toEqual(
      profileEn.metrics.map((m) => m.id),
    );

    expect(profileEs.experience.map((e) => e.id)).toEqual(
      profileEn.experience.map((e) => e.id),
    );

    profileEs.experience.forEach((companyEs, idx) => {
      const companyEn = profileEn.experience[idx];
      expect(companyEn).toBeDefined();
      if (!companyEn) return;

      expect(companyEs.roles.map((r) => r.id)).toEqual(
        companyEn.roles.map((r) => r.id),
      );
      expect(companyEs.roles.map((r) => r.isCurrent)).toEqual(
        companyEn.roles.map((r) => r.isCurrent),
      );
      expect(companyEs.roles.map((r) => r.achievements.length)).toEqual(
        companyEn.roles.map((r) => r.achievements.length),
      );
    });

    expect(profileEs.bankingCaseStudy.beforeState.stack.length).toBe(
      profileEn.bankingCaseStudy.beforeState.stack.length,
    );
    expect(profileEs.bankingCaseStudy.beforeState.painPoints.length).toBe(
      profileEn.bankingCaseStudy.beforeState.painPoints.length,
    );
    expect(profileEs.bankingCaseStudy.afterState.stack.length).toBe(
      profileEn.bankingCaseStudy.afterState.stack.length,
    );
    expect(profileEs.bankingCaseStudy.afterState.outcomes.length).toBe(
      profileEn.bankingCaseStudy.afterState.outcomes.length,
    );
    expect(profileEs.bankingCaseStudy.engineeringPillars.length).toBe(
      profileEn.bankingCaseStudy.engineeringPillars.length,
    );

    expect(profileEs.projects.map((p) => p.slug)).toEqual(
      profileEn.projects.map((p) => p.slug),
    );
    expect(profileEs.projects.map((p) => p.featured)).toEqual(
      profileEn.projects.map((p) => p.featured),
    );
    expect(profileEs.projects.map((p) => p.roleFilterTags)).toEqual(
      profileEn.projects.map((p) => p.roleFilterTags),
    );
    expect(profileEs.projects.map((p) => p.techStack)).toEqual(
      profileEn.projects.map((p) => p.techStack),
    );

    expect(profileEs.skillGroups.map((g) => g.id)).toEqual(
      profileEn.skillGroups.map((g) => g.id),
    );
    profileEs.skillGroups.forEach((groupEs, idx) => {
      const groupEn = profileEn.skillGroups[idx];
      expect(groupEn).toBeDefined();
      if (!groupEn) return;

      expect(groupEs.skills.map((s) => s.name)).toEqual(
        groupEn.skills.map((s) => s.name),
      );
      expect(groupEs.skills.map((s) => s.relevantFor)).toEqual(
        groupEn.skills.map((s) => s.relevantFor),
      );
    });

    expect(profileEs.education.map((e) => e.id)).toEqual(
      profileEn.education.map((e) => e.id),
    );
    expect(profileEs.education.map((e) => e.status)).toEqual(
      profileEn.education.map((e) => e.status),
    );
    expect(profileEs.languages.map((l) => l.id)).toEqual(
      profileEn.languages.map((l) => l.id),
    );
  });

  it('verifies physical existence in public/ for all referenced static assets', () => {
    for (const profile of [profileEs, profileEn]) {
      const assetPaths = [
        profile.basics.logoPath,
        profile.basics.heroImagePath,
        profile.basics.formalImagePath,
        profile.basics.cvPdfPath,
      ];

      for (const assetPath of assetPaths) {
        const absolutePath = resolvePublicFile(assetPath);
        expect(
          fs.existsSync(absolutePath),
          `Missing asset referenced in profile (${profile.locale}): ${assetPath}`,
        ).toBe(true);
      }
    }
  });

  it('contains no placeholder text or forbidden dead links', () => {
    const serialized = JSON.stringify([profileEs, profileEn]);
    expect(serialized).not.toMatch(/\b(TODO|FIXME)\b/);
    expect(serialized).not.toMatch(/lorem ipsum|href="#"/i);
  });
});
