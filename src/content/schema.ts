import { z } from 'zod';

export const LocaleSchema = z.enum(['es', 'en']);
export type Locale = z.infer<typeof LocaleSchema>;

export const RoleFilterTagSchema = z.enum([
  'all',
  'dotnet-backend',
  'fullstack',
  'leadership-architecture',
]);
export type RoleFilterTag = z.infer<typeof RoleFilterTagSchema>;

export const MetricHighlightSchema = z.object({
  id: z.string().min(1),
  value: z.string().min(1),
  label: z.string().min(1),
  detail: z.string().min(1),
});
export type MetricHighlight = z.infer<typeof MetricHighlightSchema>;

export const ExperienceAchievementSchema = z.object({
  category: z.string().min(1),
  description: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
});
export type ExperienceAchievement = z.infer<typeof ExperienceAchievementSchema>;

export const ExperienceRoleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  period: z.string().min(1),
  isCurrent: z.boolean(),
  promotionNote: z.string().min(1).optional(),
  summary: z.string().min(1),
  achievements: z.array(ExperienceAchievementSchema).min(1),
});
export type ExperienceRole = z.infer<typeof ExperienceRoleSchema>;

export const CompanyExperienceSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  industry: z.string().min(1),
  location: z.string().min(1),
  totalTenure: z.string().min(1),
  roles: z.array(ExperienceRoleSchema).min(1),
});
export type CompanyExperience = z.infer<typeof CompanyExperienceSchema>;

export const BankingModernizationCaseSchema = z.object({
  title: z.string().min(1),
  confidentialityNotice: z.string().min(1),
  context: z.string().min(1),
  beforeState: z.object({
    title: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    painPoints: z.array(z.string().min(1)).min(1),
  }),
  afterState: z.object({
    title: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    outcomes: z.array(z.string().min(1)).min(1),
  }),
  engineeringPillars: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      }),
    )
    .min(1),
});
export type BankingModernizationCase = z.infer<
  typeof BankingModernizationCaseSchema
>;

export const ProjectCaseStudySchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().min(1),
  category: z.string().min(1),
  featured: z.boolean(),
  roleFilterTags: z.array(RoleFilterTagSchema).min(1),
  problem: z.string().min(1),
  solution: z.string().min(1),
  architectureSummary: z.string().min(1),
  architectureDiagramAsciiOrSteps: z.array(z.string().min(1)).min(1),
  keyEngineeringHighlights: z.array(z.string().min(1)).min(1),
  techStack: z.array(z.string().min(1)).min(1),
  repoUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
});
export type ProjectCaseStudy = z.infer<typeof ProjectCaseStudySchema>;

export const SkillItemSchema = z.object({
  name: z.string().min(1),
  contextNote: z.string().min(1),
  relevantFor: z.array(RoleFilterTagSchema).min(1),
});
export type SkillItem = z.infer<typeof SkillItemSchema>;

export const SkillGroupSchema = z.object({
  id: z.string().min(1),
  domain: z.string().min(1),
  description: z.string().min(1),
  skills: z.array(SkillItemSchema).min(1),
});
export type SkillGroup = z.infer<typeof SkillGroupSchema>;

export const EducationItemSchema = z.object({
  id: z.string().min(1),
  degree: z.string().min(1),
  institution: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  status: z.enum(['in_progress', 'completed']),
  highlights: z.array(z.string().min(1)).optional(),
});
export type EducationItem = z.infer<typeof EducationItemSchema>;

export const LanguageItemSchema = z.object({
  id: z.string().min(1),
  language: z.string().min(1),
  levelBadge: z.string().min(1),
  detail: z.string().min(1),
});
export type LanguageItem = z.infer<typeof LanguageItemSchema>;

export const ProfileContentSchema = z.object({
  locale: LocaleSchema,
  basics: z.object({
    fullName: z.literal('Rafael Alejandro Jiménez Moreno'),
    shortBrandName: z.literal('R2M'),
    headline: z.string().min(1),
    subheadline: z.string().min(1),
    executiveSummary: z.string().min(1),
    currentRoleBadge: z.string().min(1),
    availabilityBadge: z.string().min(1),
    location: z.string().min(1),
    workModes: z.array(z.string().min(1)).min(1),
    email: z.literal('rjmoreno2022@gmail.com'),
    githubUrl: z.string().url(),
    linkedinUrl: z.string().url(),
    logoPath: z.string().startsWith('/'),
    heroImagePath: z.string().startsWith('/'),
    formalImagePath: z.string().startsWith('/'),
    cvPdfPath: z.string().startsWith('/'),
  }),
  recruiterQuickBrief: z.object({
    title: z.string().min(1),
    elevatorPitch: z.string().min(1),
    idealRoles: z.array(z.string().min(1)).min(1),
    keyDifferentiators: z.array(z.string().min(1)).min(1),
  }),
  metrics: z.array(MetricHighlightSchema).length(4),
  experience: z.array(CompanyExperienceSchema).min(1),
  bankingCaseStudy: BankingModernizationCaseSchema,
  projects: z.array(ProjectCaseStudySchema).min(4),
  skillGroups: z.array(SkillGroupSchema).length(4),
  education: z.array(EducationItemSchema).length(3),
  languages: z.array(LanguageItemSchema).length(2),
  ui: z.object({
    nav: z.object({
      profile: z.string().min(1),
      experience: z.string().min(1),
      bankingCase: z.string().min(1),
      projects: z.string().min(1),
      stack: z.string().min(1),
      education: z.string().min(1),
      contact: z.string().min(1),
      quickBriefButton: z.string().min(1),
      downloadCv: z.string().min(1),
    }),
    roleFilters: z.object({
      all: z.string().min(1),
      'dotnet-backend': z.string().min(1),
      fullstack: z.string().min(1),
      'leadership-architecture': z.string().min(1),
    }),
  }),
});

export type ProfileContent = z.infer<typeof ProfileContentSchema>;
