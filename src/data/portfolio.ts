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
  | 'certifications'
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

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  domain: string;
  credentialNote: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    level: number;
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
  { id: 'certifications', index: '05', accentHex: 0xeab308 },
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
  const certifications = computed<CertificationItem[]>(
    () => getLocaleContent(currentLocale.value).certifications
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
    certifications,
    skillGroups,
    languages,
    hobbies,
  };
}

/**
 * Dynamically synchronizes HTML lang, canonical URL, OpenGraph, meta description,
 * and Schema.org JSON-LD from the active locale JSON file with live computed years/age.
 */
export function syncDynamicSeo(locale: LocaleId = currentLocale.value): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const loc = getLocaleContent(locale);
  const canonicalUrl = window.location.origin + window.location.pathname;
  const yearsXp = computeExperienceYears();
  const age = computeAge();

  document.documentElement.lang = loc.seo.htmlLang;
  document.title = loc.seo.title;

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

  const ogImageUrl = `${window.location.origin}/og-card.jpg`;
  const altLocale = locale === 'fr' ? 'en_US' : 'fr_FR';

  setMeta('meta[name="description"]', 'name', 'description', loc.seo.description);
  setMeta('meta[name="keywords"]', 'name', 'keywords', loc.seo.keywords.join(', '));
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', loc.seo.siteName);
  setMeta('meta[property="og:title"]', 'property', 'og:title', loc.seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', loc.seo.description);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', loc.seo.locale);
  setMeta('meta[property="og:locale:alternate"]', 'property', 'og:locale:alternate', altLocale);
  setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', loc.seo.title);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', loc.seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', loc.seo.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', loc.seo.title);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const jsonLdScript = document.getElementById('portfolio-jsonld');
  if (jsonLdScript) {
    const allSkills = loc.skills.flatMap((g) => g.items.map((i) => i.name));
    const yearsLabel = formatMessage(loc.ui.viewport.yearsExperience, { years: yearsXp });
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${canonicalUrl}#website`,
          url: canonicalUrl,
          name: loc.seo.siteName,
          description: loc.seo.description,
          inLanguage: [loc.seo.htmlLang],
        },
        {
          '@type': 'WebApplication',
          '@id': `${canonicalUrl}#webapp`,
          name: loc.seo.title,
          url: canonicalUrl,
          image: ogImageUrl,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires WebGL & JavaScript',
          description: loc.seo.description,
          inLanguage: loc.seo.htmlLang,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'ProfilePage',
          '@id': `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          name: loc.seo.title,
          description: loc.seo.description,
          inLanguage: loc.seo.htmlLang,
          primaryImageOfPage: ogImageUrl,
          isPartOf: { '@id': `${canonicalUrl}#website` },
          mainEntity: { '@id': `${canonicalUrl}#person` },
        },
        {
          '@type': 'Person',
          '@id': `${canonicalUrl}#person`,
          name: sharedMeta.identity.name,
          givenName: sharedMeta.identity.firstName,
          familyName: sharedMeta.identity.lastName,
          alternateName: sharedMeta.identity.handle,
          jobTitle: `${loc.identity.role} (${yearsLabel})`,
          description: `${loc.identity.bio} (${age}, ${yearsLabel}, ${getCareerStartYear()}).`,
          url: canonicalUrl,
          image: ogImageUrl,
          email: `mailto:${sharedMeta.identity.email}`,
          sameAs: [sharedMeta.identity.githubUrl, sharedMeta.identity.linkedinUrl].filter(Boolean),
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Toulouse',
            addressCountry: 'FR',
          },
          knowsAbout: allSkills,
          knowsLanguage: loc.languages.map((l) => l.name),
          alumniOf: loc.education.map((e) => ({
            '@type': 'EducationalOrganization',
            name: e.institution,
          })),
          hasCredential: loc.certifications.map((c) => ({
            '@type': 'EducationalOccupationalCredential',
            name: c.title,
            recognizedBy: { '@type': 'Organization', name: c.issuer },
          })),
        },
        {
          '@type': 'ItemList',
          '@id': `${canonicalUrl}#chapters`,
          name: loc.seo.siteName,
          itemListElement: NODE_META.map((m, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: loc.chapters[m.id].title,
            description: loc.chapters[m.id].subtitle,
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(structuredData, null, 2);
  }
}

// Keep SEO and document lang synchronized whenever locale switches
watch(currentLocale, (next) => {
  syncDynamicSeo(next);
});
