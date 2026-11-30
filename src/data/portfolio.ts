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

export type FinishId = 'coast-dusk' | 'moonrise' | 'avernus-dawn';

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
  hemiSkyHex: number;
  hemiGroundHex: number;
  waterDeepHex: number;
  waterGlowHex: number;
  accentHex: number;
  secondaryHex: number;
  accentCss: string;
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

const FINISH_PALETTES: Omit<FinishConfig, 'label'>[] = [
  {
    id: 'coast-dusk',
    swatchPrimary: '#1A1624',
    swatchAccent: '#E0A858',
    backgroundHex: 0x13111c,
    fogHex: 0x1d1724,
    skyZenithHex: 0x0d1020,
    skyHorizonHex: 0x4b2f35,
    cloudTintHex: 0xe39e5d,
    sunLightHex: 0xffc785,
    hemiSkyHex: 0x8fa6d4,
    hemiGroundHex: 0x241d17,
    waterDeepHex: 0x0c1b28,
    waterGlowHex: 0xdba058,
    accentHex: 0xd6ae66,
    secondaryHex: 0x6ba7b8,
    accentCss: '#D6AE66',
  },
  {
    id: 'moonrise',
    swatchPrimary: '#0E1624',
    swatchAccent: '#82C8E5',
    backgroundHex: 0x0a101a,
    fogHex: 0x121d2d,
    skyZenithHex: 0x070c17,
    skyHorizonHex: 0x1c3147,
    cloudTintHex: 0x8bbde0,
    sunLightHex: 0xbad9ff,
    hemiSkyHex: 0x7fa9d9,
    hemiGroundHex: 0x141b24,
    waterDeepHex: 0x081522,
    waterGlowHex: 0x7dc6e0,
    accentHex: 0x82c8e5,
    secondaryHex: 0xc8a464,
    accentCss: '#82C8E5',
  },
  {
    id: 'avernus-dawn',
    swatchPrimary: '#1E1110',
    swatchAccent: '#E87E45',
    backgroundHex: 0x160c0c,
    fogHex: 0x261414,
    skyZenithHex: 0x12090d,
    skyHorizonHex: 0x5c261f,
    cloudTintHex: 0xf08c4b,
    sunLightHex: 0xffa064,
    hemiSkyHex: 0xc9836b,
    hemiGroundHex: 0x231410,
    waterDeepHex: 0x1a0e12,
    waterGlowHex: 0xeb8446,
    accentHex: 0xe88d4f,
    secondaryHex: 0xd6b06b,
    accentCss: '#E88D4F',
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

  setMeta('meta[name="description"]', 'name', 'description', loc.seo.description);
  setMeta('meta[name="keywords"]', 'name', 'keywords', loc.seo.keywords.join(', '));
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', loc.seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', loc.seo.description);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', loc.seo.locale);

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
          '@type': 'ProfilePage',
          '@id': `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          name: loc.seo.title,
          description: loc.seo.description,
          inLanguage: loc.seo.htmlLang,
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
      ],
    };
    jsonLdScript.textContent = JSON.stringify(structuredData, null, 2);
  }
}

// Keep SEO and document lang synchronized whenever locale switches
watch(currentLocale, (next) => {
  syncDynamicSeo(next);
});
