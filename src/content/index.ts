import { profileEn } from './profile.en';
import { profileEs } from './profile.es';
import {
  ProfileContentSchema,
  type Locale,
  type ProfileContent,
} from './schema';

// Validación en tiempo de carga/build para impedir contenido malformado
const validatedProfiles: Record<Locale, ProfileContent> = {
  es: ProfileContentSchema.parse(profileEs),
  en: ProfileContentSchema.parse(profileEn),
};

/**
 * Selector tipado de contenido del portafolio según idioma ('es' | 'en').
 */
export function getProfileContent(locale: Locale): ProfileContent {
  return validatedProfiles[locale];
}

export { SITE_ASSETS, SITE_LINKS } from './constants';
export { profileEs } from './profile.es';
export { profileEn } from './profile.en';
export {
  ProfileContentSchema,
  type BankingModernizationCase,
  type CompanyExperience,
  type EducationItem,
  type ExperienceAchievement,
  type ExperienceRole,
  type LanguageItem,
  type Locale,
  type MetricHighlight,
  type ProfileContent,
  type ProjectCaseStudy,
  type RoleFilterTag,
  type SkillGroup,
  type SkillItem,
} from './schema';
