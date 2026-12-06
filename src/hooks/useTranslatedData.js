import { useTranslation } from 'react-i18next';
import {
  highlights as rawHighlights,
  funFacts as rawFunFacts,
  experience as rawExperience,
  skills as rawSkills,
  languages as rawLanguages,
  siteNavigation as rawNav,
  personalInfo as rawPersonalInfo,
  certificates as rawCertificates,
  education as rawEducation,
  educationMemories as rawMemories,
  activities as rawActivities,
  prizes as rawPrizes,
  projects as rawProjects,
  posts as rawPosts,
} from '../data';

export const useTranslatedData = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'vi';
  const isEn = lang.startsWith('en');

  const highlights = rawHighlights.map((h, i) => ({
    ...h,
    title: t(`highlights.${i}.title`, { defaultValue: h.title }),
    description: t(`highlights.${i}.description`, { defaultValue: h.description }),
  }));

  const funFacts = rawFunFacts.map((f, i) => ({
    ...f,
    title: t(`funFacts.${i}.title`, { defaultValue: f.title }),
    description: t(`funFacts.${i}.description`, { defaultValue: f.description }),
  }));

  const experience = rawExperience.map((e, i) => ({
    ...e,
    role: t(`experience.${i}.role`, { defaultValue: e.role }),
    company: t(`experience.${i}.company`, { defaultValue: e.company }),
    type: t(`experience.${i}.type`, { defaultValue: e.type }),
    duration: t(`experience.${i}.duration`, { defaultValue: e.duration }),
    status: t(`experience.${i}.status`, { defaultValue: e.status }),
    description: t(`experience.${i}.description`, { defaultValue: e.description }),
  }));

  const skills = rawSkills.map((cat, ci) => ({
    ...cat,
    category: t(`skills.${ci}.category`, { defaultValue: cat.category }),
    items: cat.items.map((item, ii) => ({
      ...item,
      name: t(`skills.${ci}.items.${ii}.name`, { defaultValue: item.name }),
    })),
  }));

  const languages = rawLanguages.map((l, i) => ({
    ...l,
    name: t(`languages.${i}.name`, { defaultValue: l.name }),
    level: t(`languages.${i}.level`, { defaultValue: l.level }),
    description: t(`languages.${i}.description`, { defaultValue: l.description }),
  }));

  const siteNavigation = rawNav.map((n, i) => ({
    ...n,
    title: t(`siteNavigation.${i}.title`, { defaultValue: n.title }),
    desc: t(`siteNavigation.${i}.desc`, { defaultValue: n.desc }),
  }));

  const personalInfo = {
    ...rawPersonalInfo,
    title: t('personalInfo.title', { defaultValue: rawPersonalInfo.title }),
    intro: t('personalInfo.intro', { defaultValue: rawPersonalInfo.intro }),
    story: {
      title: t('personalInfo.storyTitle', { defaultValue: rawPersonalInfo.story.title }),
      content: t('personalInfo.storyContent', { defaultValue: rawPersonalInfo.story.content }),
    },
  };

  const certificates = rawCertificates.map((c, i) => {
    const fallbackDesc = isEn ? (c.descriptionEn || c.description) : (c.descriptionVi || c.description);
    return {
      ...c,
      description: (isEn ? c.descriptionEn : c.descriptionVi) || t(`certificateItems.${i}.description`, { defaultValue: fallbackDesc }),
    };
  });

  const education = rawEducation.map((e, i) => ({
    ...e,
    degree: (isEn ? e.degreeEn : e.degreeVi) || t(`educationItems.${i}.degree`, { defaultValue: e.degree }),
    description: (isEn ? e.descriptionEn : e.descriptionVi) || t(`educationItems.${i}.description`, { defaultValue: e.description }),
  }));

  const educationMemories = rawMemories.map((m, i) => ({
    ...m,
    caption: t(`memoryItems.${i}.caption`, { defaultValue: m.caption }),
  }));

  const activities = rawActivities.map((a, i) => ({
    ...a,
    title: (isEn ? a.titleEn : a.titleVi) || t(`activityItems.${i}.title`, { defaultValue: a.title }),
    role: (isEn ? a.roleEn : a.roleVi) || t(`activityItems.${i}.role`, { defaultValue: a.role }),
    description: (isEn ? a.descriptionEn : a.descriptionVi) || t(`activityItems.${i}.description`, { defaultValue: a.description }),
  }));

  const prizes = rawPrizes.map((p, i) => ({
    ...p,
    title: t(`prizeItems.${i}.title`, { defaultValue: p.title }),
    position: t(`prizeItems.${i}.position`, { defaultValue: p.position }),
    description: t(`prizeItems.${i}.description`, { defaultValue: p.description }),
  }));

  const projects = rawProjects.map((p, i) => ({
    ...p,
    role: (isEn ? p.roleEn : p.roleVi) || t(`projectItems.${i}.role`, { defaultValue: p.role }),
    description: (isEn ? p.descriptionEn : p.descriptionVi) || t(`projectItems.${i}.description`, { defaultValue: p.description }),
    challenge: (isEn ? p.challengeEn : p.challengeVi) || t(`projectItems.${i}.challenge`, { defaultValue: p.challenge }),
    highlights: (isEn ? p.highlightsEn : p.highlightsVi) || t(`projectItems.${i}.highlights`, { returnObjects: true, defaultValue: p.highlights }),
  }));

  const posts = rawPosts.map((p, i) => {
    const localizedTitle = isEn ? p.titleEn : p.titleVi;
    const localizedExcerpt = isEn ? p.excerptEn : p.excerptVi;
    const localizedContent = isEn ? p.contentEn : p.contentVi;

    return {
      ...p,
      title: localizedTitle || (t(`postItems.${i}.title`) !== `postItems.${i}.title` ? t(`postItems.${i}.title`) : (p.title || p.titleVi)),
      excerpt: localizedExcerpt || (t(`postItems.${i}.excerpt`) !== `postItems.${i}.excerpt` ? t(`postItems.${i}.excerpt`) : (p.excerpt || p.excerptVi)),
      content: localizedContent || (t(`postItems.${i}.content`) !== `postItems.${i}.content` ? t(`postItems.${i}.content`) : (p.content || p.contentVi)),
    };
  });

  return { highlights, funFacts, experience, skills, languages, siteNavigation, personalInfo, certificates, education, educationMemories, activities, prizes, projects, posts, lang };
};
