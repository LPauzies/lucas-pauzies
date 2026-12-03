import { computed, watch } from 'vue';
import sharedMeta from './portfolio.json';
import {
  currentLocale,
  formatMessage,
  getLocaleContent,
  type LocaleId,
} from '../i18n';

export type ChapterId =
  | 'overview'
  | 'me'
  | 'experiences'
  | 'skills'
  | 'education'
  | 'projects'
  | 'languages'
  | 'hobbies';

export type NodeChapterId = Exclude<ChapterId, 'overview'>;

export type FinishId = 'spring' | 'summer' | 'autumn' | 'winter';

export type CameraPresetId = 'camp' | 'valley' | 'citadel';

export interface FinishConfig {
  id: FinishId;
  label: string;
  swatchPrimary: string;
  swatchAccent: string;
  backgroundHex: number;
  fogHex: number;
  skyZenithHex: number;
  skyHorizonHex: number;
  cloudTintHex: number;
  sunLightHex: number;
  sunIntensity: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
  hemiIntensity: number;
  waterDeepHex: number;
  waterGlowHex: number;
  accentHex: number;
  secondaryHex: number;
  accentCss: string;
  oakTintHex: number;
  sacredOakTintHex: number;
  pineTintHex: number;
  grassTintHex: number;
  groundTintHex: number;
  fallenLeafTintHex: number;
  airborneTintHex: number;
  snowAmount: number;
}

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  impact: string;
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  focus: string;
  highlights: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface LanguageItem {
  name: string;
  level: string;
  score: number;
  details: string;
}

export interface HobbyItem {
  title: string;
  domain: string;
  description: string;
}

export interface PortfolioNodeConfig {
  id: NodeChapterId;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  landmarkName: string;
  accentHex: number;
}

export interface JourneyStop {
  id: ChapterId;
  index: string;
  label: string;
  progress: number;
  accentHex: number;
}

/**
 * Computes exact completed full years since an ISO date string (YYYY-MM-DD),
 * accounting for month and day so age and experience stay accurate automatically.
 */
export function computeFullYearsSince(
  isoDate: string,
  referenceDate: Date = new Date()
): number {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return 0;
  const [year, month, day] = parts;
  let years = referenceDate.getFullYear() - year;
  const currentMonth = referenceDate.getMonth() + 1;
  const currentDay = referenceDate.getDate();
  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    years--;
  }
  return Math.max(0, years);
}

export function computeAge(): number {
  return computeFullYearsSince(sharedMeta.identity.birthDate);
}

export function computeExperienceYears(): number {
  return Math.max(1, computeFullYearsSince(sharedMeta.identity.careerStartDate));
}

export function getCareerStartYear(): number {
  const parsed = Number(sharedMeta.identity.careerStartDate.split('-')[0]);
  return Number.isNaN(parsed) ? 2018 : parsed;
}

/**
 * Auto-detects the current meteorological/astronomical season (Northern Hemisphere)
 * so the 3D valley atmosphere naturally reflects the visitor's real time of year.
 */
export function getCurrentSeason(date: Date = new Date()): FinishId {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const md = month * 100 + day;
  if (md >= 320 && md < 621) return 'spring';
  if (md >= 621 && md < 922) return 'summer';
  if (md >= 922 && md < 1221) return 'autumn';
  return 'winter';
}

const FINISH_PALETTES: Omit<FinishConfig, 'label'>[] = [
  {
    id: 'spring',
    swatchPrimary: '#52A872',
    swatchAccent: '#F7B7C9',
    backgroundHex: 0x3b5878,
    fogHex: 0x7698b4,
    skyZenithHex: 0x244c7a,
    skyHorizonHex: 0x9ec0d8,
    cloudTintHex: 0xf6ece4,
    sunLightHex: 0xfff0d4,
    sunIntensity: 2.65,
    hemiSkyHex: 0x9ec4e6,
    hemiGroundHex: 0x2d4026,
    hemiIntensity: 0.78,
    waterDeepHex: 0x0c3c4c,
    waterGlowHex: 0x3ba0a6,
    accentHex: 0xeeb280,
    secondaryHex: 0x72c8b0,
    accentCss: '#7EC98E',
    oakTintHex: 0xa6e86c,
    sacredOakTintHex: 0xcbf48a,
    pineTintHex: 0x88cc7a,
    grassTintHex: 0xb2e874,
    groundTintHex: 0xd0e6bc,
    fallenLeafTintHex: 0xffc6d6,
    airborneTintHex: 0xffd2e0,
    snowAmount: 0.0,
  },
  {
    id: 'summer',
    swatchPrimary: '#2E7D4F',
    swatchAccent: '#F0BA52',
    backgroundHex: 0x24466c,
    fogHex: 0x6289a8,
    skyZenithHex: 0x163d6e,
    skyHorizonHex: 0x8ab5d4,
    cloudTintHex: 0xfff3de,
    sunLightHex: 0xffe4aa,
    sunIntensity: 2.95,
    hemiSkyHex: 0x8ebde6,
    hemiGroundHex: 0x25381f,
    hemiIntensity: 0.74,
    waterDeepHex: 0x09354a,
    waterGlowHex: 0x2d8d9c,
    accentHex: 0xeec068,
    secondaryHex: 0x54b2c4,
    accentCss: '#EBB85B',
    oakTintHex: 0x7ad052,
    sacredOakTintHex: 0x9be266,
    pineTintHex: 0x68b062,
    grassTintHex: 0x86ca54,
    groundTintHex: 0xc2d8aa,
    fallenLeafTintHex: 0x9ac85c,
    airborneTintHex: 0xc2e674,
    snowAmount: 0.0,
  },
  {
    id: 'autumn',
    swatchPrimary: '#94431E',
    swatchAccent: '#E89D46',
    backgroundHex: 0x1d1a28,
    fogHex: 0x4b3b3d,
    skyZenithHex: 0x141d34,
    skyHorizonHex: 0x7e4d40,
    cloudTintHex: 0xe69f5c,
    sunLightHex: 0xffbe74,
    sunIntensity: 2.55,
    hemiSkyHex: 0x8fa4c8,
    hemiGroundHex: 0x332216,
    hemiIntensity: 0.68,
    waterDeepHex: 0x0d2d3d,
    waterGlowHex: 0x2f6c78,
    accentHex: 0xe89d46,
    secondaryHex: 0x6ba7b8,
    accentCss: '#E89D46',
    oakTintHex: 0xf49c36,
    sacredOakTintHex: 0xffc44c,
    pineTintHex: 0x7c9c6e,
    grassTintHex: 0xcda44c,
    groundTintHex: 0xd0bc92,
    fallenLeafTintHex: 0xf2942c,
    airborneTintHex: 0xf6a23c,
    snowAmount: 0.0,
  },
  {
    id: 'winter',
    swatchPrimary: '#365678',
    swatchAccent: '#DCEEFF',
    backgroundHex: 0x1c2b3c,
    fogHex: 0x7a92ab,
    skyZenithHex: 0x1c304a,
    skyHorizonHex: 0x9eb4ca,
    cloudTintHex: 0xdce8f4,
    sunLightHex: 0xdcecff,
    sunIntensity: 2.15,
    hemiSkyHex: 0xaec8e4,
    hemiGroundHex: 0x5c6e80,
    hemiIntensity: 0.86,
    waterDeepHex: 0x0e283a,
    waterGlowHex: 0x4f7f98,
    accentHex: 0xaad4f5,
    secondaryHex: 0xd8ecff,
    accentCss: '#A8D4F5',
    oakTintHex: 0xb4cadc,
    sacredOakTintHex: 0xd2e4f4,
    pineTintHex: 0xa2c0d2,
    grassTintHex: 0xaec4d2,
    groundTintHex: 0xe8f2fc,
    fallenLeafTintHex: 0xd2e2f0,
    airborneTintHex: 0xeef6ff,
    snowAmount: 1.0,
  },
];

const NODE_META: { id: NodeChapterId; index: string; accentHex: number }[] = [
  { id: 'me', index: '01', accentHex: 0xf59e0b },
  { id: 'experiences', index: '02', accentHex: 0x38bdf8 },
  { id: 'skills', index: '03', accentHex: 0xf97316 },
  { id: 'education', index: '04', accentHex: 0x34d399 },
  { id: 'projects', index: '05', accentHex: 0xeab308 },
  { id: 'languages', index: '06', accentHex: 0xf59e0b },
  { id: 'hobbies', index: '07', accentHex: 0xd6ae66 },
];

const CAMERA_PRESET_BASE: Omit<CameraPreset, 'label'>[] = [
  { id: 'camp', position: [1.8, 3.8, 25.5], target: [-0.8, 1.35, 11.0] },
  { id: 'valley', position: [15.5, 13.5, 14.0], target: [-1.5, 1.0, -14.0] },
  { id: 'citadel', position: [-2.5, 9.8, -19.0], target: [0.0, 5.2, -46.0] },
];

export const FINISHES: FinishConfig[] = FINISH_PALETTES.map((p) => ({
  ...p,
  label: getLocaleContent('fr').finishes[p.id],
}));

export const PORTFOLIO_NODES: PortfolioNodeConfig[] = NODE_META.map((m) => {
  const ch = getLocaleContent('fr').chapters[m.id];
  return {
    id: m.id,
    index: m.index,
    accentHex: m.accentHex,
    shortLabel: ch.shortLabel,
    title: ch.title,
    subtitle: ch.subtitle,
    landmarkName: ch.landmarkName,
  };
});

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'overview',
    index: '00',
    label: getLocaleContent('fr').overview.label,
    progress: 0,
    accentHex: 0xd6ae66,
  },
  ...PORTFOLIO_NODES.map((node, idx) => ({
    id: node.id as ChapterId,
    index: node.index,
    label: node.shortLabel,
    progress: (idx + 1) / PORTFOLIO_NODES.length,
    accentHex: node.accentHex,
  })),
];

export function getStopProgress(id: ChapterId): number {
  return JOURNEY_STOPS.find((s) => s.id === id)?.progress ?? 0;
}

export function getChapterAtProgress(progress: number): ChapterId {
  let closest = JOURNEY_STOPS[0];
  let minDiff = Math.abs(progress - closest.progress);
  for (let i = 1; i < JOURNEY_STOPS.length; i++) {
    const diff = Math.abs(progress - JOURNEY_STOPS[i].progress);
    if (diff < minDiff) {
      minDiff = diff;
      closest = JOURNEY_STOPS[i];
    }
  }
  return closest.id;
}

/**
 * Reactive composable exposing 100% JSON-driven localized portfolio data
 * (editing src/data/locales/fr.json & en.json updates every view automatically).
 */
export function usePortfolioData() {
  const profile = computed(() => {
    const loc = getLocaleContent(currentLocale.value);
    const years = computeExperienceYears();
    return {
      ...sharedMeta.identity,
      ...loc.identity,
      metrics: [
        { value: `${years}+`, label: loc.identity.experienceMetricLabel },
        ...loc.identity.extraMetrics,
      ],
    };
  });

  const nodes = computed<PortfolioNodeConfig[]>(() => {
    const loc = getLocaleContent(currentLocale.value);
    return NODE_META.map((m) => {
      const ch = loc.chapters[m.id];
      return {
        id: m.id,
        index: m.index,
        accentHex: m.accentHex,
        shortLabel: ch.shortLabel,
        title: ch.title,
        subtitle: ch.subtitle,
        landmarkName: ch.landmarkName,
      };
    });
  });

  const journeyStops = computed<JourneyStop[]>(() => {
    const loc = getLocaleContent(currentLocale.value);
    return [
      {
        id: 'overview',
        index: '00',
        label: loc.overview.label,
        progress: 0,
        accentHex: 0xd6ae66,
      },
      ...nodes.value.map((node, idx) => ({
        id: node.id as ChapterId,
        index: node.index,
        label: node.shortLabel,
        progress: (idx + 1) / nodes.value.length,
        accentHex: node.accentHex,
      })),
    ];
  });

  const finishes = computed<FinishConfig[]>(() => {
    const loc = getLocaleContent(currentLocale.value);
    return FINISH_PALETTES.map((p) => ({
      ...p,
      label: loc.finishes[p.id],
    }));
  });

  const cameraPresets = computed<CameraPreset[]>(() => {
    const loc = getLocaleContent(currentLocale.value);
    return CAMERA_PRESET_BASE.map((c) => ({
      ...c,
      label: loc.cameraPresets[c.id],
    }));
  });

  const experiences = computed<ExperienceItem[]>(
    () => getLocaleContent(currentLocale.value).experiences
  );
  const education = computed<EducationItem[]>(
    () => getLocaleContent(currentLocale.value).education
  );
  const projects = computed<ProjectItem[]>(
    () => getLocaleContent(currentLocale.value).projects
  );
  const skillGroups = computed<SkillGroup[]>(
    () => getLocaleContent(currentLocale.value).skills
  );
  const languages = computed<LanguageItem[]>(
    () => getLocaleContent(currentLocale.value).languages
  );
  const hobbies = computed<HobbyItem[]>(
    () => getLocaleContent(currentLocale.value).hobbies
  );

  return {
    profile,
    nodes,
    journeyStops,
    finishes,
    cameraPresets,
    experiences,
    education,
    projects,
    skillGroups,
    languages,
    hobbies,
  };
}

const CHAPTER_HASH_ALIASES: Record<string, ChapterId> = {
  overview: 'overview',
  accueil: 'overview',
  me: 'me',
  profil: 'me',
  profile: 'me',
  experiences: 'experiences',
  experience: 'experiences',
  parcours: 'experiences',
  skills: 'skills',
  competences: 'skills',
  education: 'education',
  formation: 'education',
  projects: 'projects',
  projets: 'projects',
  languages: 'languages',
  langues: 'languages',
  hobbies: 'hobbies',
  passions: 'hobbies',
};

export function getChapterFromHash(hash: string): ChapterId {
  const slug = hash.replace(/^#\/?/, '').trim().toLowerCase();
  return CHAPTER_HASH_ALIASES[slug] ?? 'overview';
}

export function getHashForChapter(chapter: ChapterId): string {
  return chapter === 'overview' ? '' : `#${chapter}`;
}

let lastSeoChapter: ChapterId = 'overview';

/**
 * Dynamically synchronizes HTML lang, canonical URL, bilingual hreflang alternates,
 * OpenGraph, Twitter cards, per-chapter title/description, and Schema.org JSON-LD
 * from the active locale JSON file with live computed years/age.
 */
export function syncDynamicSeo(
  locale: LocaleId = currentLocale.value,
  chapter: ChapterId = lastSeoChapter
): void {
  lastSeoChapter = chapter;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const loc = getLocaleContent(locale);
  const basePathUrl = window.location.origin + window.location.pathname;
  const canonicalUrl = locale === 'en' ? `${basePathUrl}?lang=en` : basePathUrl;
  const frAlternateUrl = basePathUrl;
  const enAlternateUrl = `${basePathUrl}?lang=en`;
  const yearsXp = computeExperienceYears();
  const age = computeAge();

  const chapterMeta = chapter !== 'overview' ? loc.chapters[chapter] : null;
  const pageTitle = chapterMeta
    ? `${chapterMeta.title} – Lucas Pauzies | Lead Data Engineer`
    : loc.seo.title;
  const pageDescription = chapterMeta
    ? `${chapterMeta.title} — ${chapterMeta.subtitle}. ${loc.seo.siteName} (${loc.identity.role}).`
    : loc.seo.description;

  document.documentElement.lang = loc.seo.htmlLang;
  document.title = pageTitle;

  const setMeta = (
    selector: string,
    attr: 'name' | 'property',
    key: string,
    value: string
  ) => {
    let el = document.head.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  const setLink = (selector: string, attrs: Record<string, string>) => {
    let el = document.head.querySelector(selector) as HTMLLinkElement | null;
    if (!el) {
      el = document.createElement('link');
      document.head.appendChild(el);
    }
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
  };

  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  const ogImageUrl = new URL(`${baseUrl}og-card.jpg`, window.location.origin).href;
  const altLocale = locale === 'fr' ? 'en_US' : 'fr_FR';

  setMeta('meta[name="description"]', 'name', 'description', pageDescription);
  setMeta('meta[name="keywords"]', 'name', 'keywords', loc.seo.keywords.join(', '));
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', loc.seo.siteName);
  setMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
  setMeta('meta[property="og:description"]', 'property', 'og:description', pageDescription);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', loc.seo.locale);
  setMeta('meta[property="og:locale:alternate"]', 'property', 'og:locale:alternate', altLocale);
  setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', ogImageUrl);
  setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', pageTitle);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', pageTitle);

  setLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
  setLink('link[rel="alternate"][hreflang="fr"]', {
    rel: 'alternate',
    hreflang: 'fr',
    href: frAlternateUrl,
  });
  setLink('link[rel="alternate"][hreflang="en"]', {
    rel: 'alternate',
    hreflang: 'en',
    href: enAlternateUrl,
  });
  setLink('link[rel="alternate"][hreflang="x-default"]', {
    rel: 'alternate',
    hreflang: 'x-default',
    href: frAlternateUrl,
  });

  const jsonLdScript = document.getElementById('portfolio-jsonld');
  if (jsonLdScript) {
    const allSkills = loc.skills.flatMap((g) => g.items.map((i) => i.name));
    const yearsLabel = formatMessage(loc.ui.viewport.yearsExperience, { years: yearsXp });
    const personId = `${basePathUrl}#person`;
    const projectEntities = loc.projects.map((proj) => {
      const primaryUrl = proj.links[0]?.url ?? basePathUrl;
      const otherUrls = proj.links.slice(1).map((l) => l.url);
      const isWebsite = proj.id === 'proj-mtgpau';
      if (isWebsite) {
        return {
          '@type': 'WebSite',
          '@id': `${basePathUrl}#${proj.id}`,
          name: proj.title,
          description: proj.description,
          url: primaryUrl,
          author: { '@id': personId },
        };
      }
      return {
        '@type': 'SoftwareApplication',
        '@id': `${basePathUrl}#${proj.id}`,
        name: proj.title,
        applicationCategory: 'BrowserApplication',
        operatingSystem: 'Chrome, Firefox',
        description: proj.description,
        url: primaryUrl,
        ...(otherUrls.length > 0 ? { sameAs: otherUrls } : {}),
        author: { '@id': personId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      };
    });

    const breadcrumbItems: Array<{
      '@type': 'ListItem';
      position: number;
      name: string;
      item: string;
    }> = [
      {
        '@type': 'ListItem',
        position: 1,
        name: loc.overview.label,
        item: canonicalUrl,
      },
    ];
    if (chapterMeta) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: chapterMeta.title,
        item: `${canonicalUrl}#${chapter}`,
      });
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${basePathUrl}#website`,
          url: basePathUrl,
          name: loc.seo.siteName,
          description: loc.seo.description,
          inLanguage: ['fr-FR', 'en-US'],
          author: { '@id': personId },
        },
        {
          '@type': 'WebApplication',
          '@id': `${basePathUrl}#webapp`,
          name: loc.seo.title,
          url: canonicalUrl,
          image: ogImageUrl,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires WebGL & JavaScript',
          description: loc.seo.description,
          inLanguage: loc.seo.htmlLang,
          author: { '@id': personId },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'ProfilePage',
          '@id': `${basePathUrl}#profilepage`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDescription,
          inLanguage: loc.seo.htmlLang,
          dateModified: new Date().toISOString().slice(0, 10),
          primaryImageOfPage: ogImageUrl,
          isPartOf: { '@id': `${basePathUrl}#website` },
          mainEntity: { '@id': personId },
        },
        {
          '@type': 'Person',
          '@id': personId,
          name: sharedMeta.identity.name,
          givenName: sharedMeta.identity.firstName,
          familyName: sharedMeta.identity.lastName,
          alternateName: sharedMeta.identity.handle,
          jobTitle: `${loc.identity.role} (${yearsLabel})`,
          description: `${loc.identity.bio} (${age}, ${yearsLabel}, ${getCareerStartYear()}).`,
          url: basePathUrl,
          image: ogImageUrl,
          email: `mailto:${sharedMeta.identity.email}`,
          sameAs: [
            sharedMeta.identity.githubUrl,
            sharedMeta.identity.linkedinUrl,
            'https://mtgpau.github.io/mtgpau/',
          ].filter(Boolean),
          worksFor: [
            { '@type': 'Organization', name: 'Paylead' },
            { '@type': 'EducationalOrganization', name: 'CY Tech' },
          ],
          hasOccupation: [
            {
              '@type': 'Occupation',
              name: loc.identity.role,
              skills: 'ClickHouse, Dagster, Apache Kafka, Python, Rust, dbt, Polars, MLOps, Agentic AI',
            },
          ],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Pau',
            addressRegion: 'Nouvelle-Aquitaine',
            addressCountry: 'FR',
          },
          knowsAbout: allSkills,
          knowsLanguage: loc.languages.map((l) => l.name),
          alumniOf: loc.education.map((e) => ({
            '@type': 'EducationalOrganization',
            name: e.institution,
          })),
        },
        ...projectEntities,
        {
          '@type': 'BreadcrumbList',
          '@id': `${basePathUrl}#breadcrumb`,
          itemListElement: breadcrumbItems,
        },
        {
          '@type': 'ItemList',
          '@id': `${basePathUrl}#chapters`,
          name: loc.seo.siteName,
          itemListElement: NODE_META.map((m, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: loc.chapters[m.id].title,
            description: loc.chapters[m.id].subtitle,
            url: `${canonicalUrl}#${m.id}`,
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(structuredData, null, 2);
  }
}

// Keep SEO and document lang synchronized whenever locale switches
watch(currentLocale, (next) => {
  syncDynamicSeo(next, lastSeoChapter);
});
