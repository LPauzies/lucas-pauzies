import rawPortfolio from './portfolio.json';

export type ChapterId =
  | 'overview'
  | 'me'
  | 'experiences'
  | 'education'
  | 'certifications'
  | 'skills'
  | 'languages'
  | 'hobbies';

export type NodeChapterId = Exclude<ChapterId, 'overview'>;

export type FinishId = 'obsidian-amber' | 'polar-titanium' | 'carbon-gold';

export type CameraPresetId = 'orbit' | 'core' | 'zenith';

export interface FinishConfig {
  id: FinishId;
  label: string;
  swatchPrimary: string;
  swatchAccent: string;
  backgroundHex: number;
  metalHex: number;
  darkChassisHex: number;
  accentHex: number;
  secondaryHex: number;
  coreHex: number;
  glassTintHex: number;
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
  orbitRadius: number;
  orbitAngle: number;
  orbitHeight: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentHex: number;
}

/**
 * Computes exact completed full years since an ISO date string (YYYY-MM-DD),
 * accounting for month and day so age and experience stay accurate every day.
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
  return computeFullYearsSince(rawPortfolio.identity.birthDate);
}

export function computeExperienceYears(): number {
  return Math.max(1, computeFullYearsSince(rawPortfolio.identity.careerStartDate));
}

export function getCareerStartYear(): number {
  const parsed = Number(rawPortfolio.identity.careerStartDate.split('-')[0]);
  return Number.isNaN(parsed) ? 2018 : parsed;
}

export const PROFILE = {
  ...rawPortfolio.identity,
  metrics: [
    { value: `${computeExperienceYears()}+`, label: "ans d'expérience" },
    ...rawPortfolio.identity.extraMetrics,
  ],
};

export const SEO_CONFIG = rawPortfolio.seo;
export const EXPERIENCES: ExperienceItem[] = rawPortfolio.experiences;
export const EDUCATION: EducationItem[] = rawPortfolio.education;
export const CERTIFICATIONS: CertificationItem[] = rawPortfolio.certifications;
export const SKILL_GROUPS: SkillGroup[] = rawPortfolio.skills;
export const LANGUAGES: LanguageItem[] = rawPortfolio.languages;
export const HOBBIES: HobbyItem[] = rawPortfolio.hobbies;

export const FINISHES: FinishConfig[] = [
  {
    id: 'obsidian-amber',
    label: 'Obsidienne & Champagne',
    swatchPrimary: '#14171F',
    swatchAccent: '#D8B26E',
    backgroundHex: 0x090b10,
    metalHex: 0xcbd2dd,
    darkChassisHex: 0x151821,
    accentHex: 0xd8b26e,
    secondaryHex: 0x8ea4c8,
    coreHex: 0x1b202c,
    glassTintHex: 0xeaf0f8,
    accentCss: '#D8B26E',
  },
  {
    id: 'polar-titanium',
    label: 'Titane & Platine',
    swatchPrimary: '#1E2430',
    swatchAccent: '#93B8E8',
    backgroundHex: 0x090c12,
    metalHex: 0xe3e8f0,
    darkChassisHex: 0x1b212e,
    accentHex: 0x93b8e8,
    secondaryHex: 0xc2cde0,
    coreHex: 0x1e293b,
    glassTintHex: 0xf0f6ff,
    accentCss: '#93B8E8',
  },
  {
    id: 'carbon-gold',
    label: 'Graphite & Bronze',
    swatchPrimary: '#181614',
    swatchAccent: '#C5935A',
    backgroundHex: 0x0b0908,
    metalHex: 0xd9d2c9,
    darkChassisHex: 0x1b1815,
    accentHex: 0xc5935a,
    secondaryHex: 0x9c8b7a,
    coreHex: 0x241f1b,
    glassTintHex: 0xf8efe2,
    accentCss: '#C5935A',
  },
];

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'orbit',
    label: 'Vue Orbite',
    position: [0, 3.4, 9.6],
    target: [0, 0.3, 0],
  },
  {
    id: 'core',
    label: 'Cœur Neural',
    position: [2.6, 1.8, 4.4],
    target: [0, 0.45, 0],
  },
  {
    id: 'zenith',
    label: 'Plan Zénithal',
    position: [0.01, 10.2, 3.6],
    target: [0, 0, 0],
  },
];

function buildBeaconCamera(
  orbitRadius: number,
  orbitAngle: number,
  orbitHeight: number
): {
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
} {
  const bx = Math.cos(orbitAngle) * orbitRadius;
  const by = orbitHeight + 0.42;
  const bz = Math.sin(orbitAngle) * orbitRadius;

  // Outward radial unit vector from core through beacon
  const outX = Math.cos(orbitAngle);
  const outZ = Math.sin(orbitAngle);

  // Screen-right unit vector when looking inward from outside (-outDir × up)
  const rightX = Math.sin(orbitAngle);
  const rightZ = -Math.cos(orbitAngle);

  // Camera sits directly outside the beacon looking inward toward beacon + core
  const camDistOut = 3.55;
  const camPos: [number, number, number] = [
    Number((bx + outX * camDistOut + rightX * 0.45).toFixed(3)),
    Number((by + 0.65).toFixed(3)),
    Number((bz + outZ * camDistOut + rightZ * 0.45).toFixed(3)),
  ];

  // Shift look-at target slightly toward screen-right so the beacon sits prominently
  // in the open left-center stage, completely clear of the right-side chapter drawer
  const camTarget: [number, number, number] = [
    Number((bx * 0.78 + rightX * 0.92).toFixed(3)),
    Number((by - 0.08).toFixed(3)),
    Number((bz * 0.78 + rightZ * 0.92).toFixed(3)),
  ];

  return { cameraPosition: camPos, cameraTarget: camTarget };
}

const RAW_NODES: Omit<PortfolioNodeConfig, 'cameraPosition' | 'cameraTarget'>[] = [
  {
    id: 'me',
    index: '01',
    shortLabel: 'Profil',
    title: 'Identité & Vision',
    subtitle: `${PROFILE.role} · Architecture & Ingénierie IA`,
    orbitRadius: 4.15,
    orbitAngle: -Math.PI * 0.5,
    orbitHeight: 0.95,
    accentHex: 0xf59e0b,
  },
  {
    id: 'experiences',
    index: '02',
    shortLabel: 'Expériences',
    title: 'Parcours Professionnel',
    subtitle: 'Leadership technique, plateformes critiques et pipelines CI/CD',
    orbitRadius: 4.45,
    orbitAngle: -Math.PI * 0.21,
    orbitHeight: 0.45,
    accentHex: 0x38bdf8,
  },
  {
    id: 'skills',
    index: '03',
    shortLabel: 'Compétences',
    title: 'Compétences IT & IA',
    subtitle: 'Écosystème TypeScript, Vue 3, Cloud Native & systèmes intelligents',
    orbitRadius: 4.35,
    orbitAngle: Math.PI * 0.08,
    orbitHeight: -0.1,
    accentHex: 0xf59e0b,
  },
  {
    id: 'education',
    index: '04',
    shortLabel: 'Formation',
    title: 'Formation Académique',
    subtitle: 'Ingénierie informatique, systèmes distribués et fondations mathématiques',
    orbitRadius: 4.2,
    orbitAngle: Math.PI * 0.37,
    orbitHeight: 0.75,
    accentHex: 0x60a5fa,
  },
  {
    id: 'certifications',
    index: '05',
    shortLabel: 'Certifications',
    title: 'Certifications & Standards',
    subtitle: 'Cloud, DevOps, sécurité applicative et excellence opérationnelle',
    orbitRadius: 4.4,
    orbitAngle: Math.PI * 0.66,
    orbitHeight: 0.15,
    accentHex: 0xfbbf24,
  },
  {
    id: 'languages',
    index: '06',
    shortLabel: 'Langues',
    title: 'Langues & Communication',
    subtitle: 'Collaboration technique internationale et rédaction d’architecture',
    orbitRadius: 4.15,
    orbitAngle: Math.PI * 0.95,
    orbitHeight: 0.95,
    accentHex: 0x38bdf8,
  },
  {
    id: 'hobbies',
    index: '07',
    shortLabel: 'Passions',
    title: 'Exploration & Passions',
    subtitle: 'Veille IA, graphisme temps réel, open-source et sport d’endurance',
    orbitRadius: 4.3,
    orbitAngle: Math.PI * 1.24,
    orbitHeight: 0.1,
    accentHex: 0xf59e0b,
  },
];

export const PORTFOLIO_NODES: PortfolioNodeConfig[] = RAW_NODES.map((node) => ({
  ...node,
  ...buildBeaconCamera(node.orbitRadius, node.orbitAngle, node.orbitHeight),
}));

export interface JourneyStop {
  id: ChapterId;
  index: string;
  label: string;
  progress: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentHex: number;
}

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'overview',
    index: '00',
    label: 'Accueil',
    progress: 0,
    cameraPosition: [0, 3.3, 9.6],
    cameraTarget: [0, 0.35, 0],
    accentHex: 0xf59e0b,
  },
  ...PORTFOLIO_NODES.map((node, idx) => ({
    id: node.id as ChapterId,
    index: node.index,
    label: node.shortLabel,
    progress: (idx + 1) / PORTFOLIO_NODES.length,
    cameraPosition: node.cameraPosition,
    cameraTarget: node.cameraTarget,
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
 * Dynamically synchronizes canonical URL, og:url, title, meta description,
 * and Schema.org JSON-LD from portfolio.json with live computed years/age.
 */
export function syncDynamicSeo(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const canonicalUrl = window.location.origin + window.location.pathname;
  const yearsXp = computeExperienceYears();
  const age = computeAge();

  document.title = SEO_CONFIG.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    let el = document.head.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', SEO_CONFIG.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', SEO_CONFIG.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', SEO_CONFIG.description);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Sync live Schema.org JSON-LD reflecting any edits made in portfolio.json
  const jsonLdScript = document.getElementById('portfolio-jsonld');
  if (jsonLdScript) {
    const allSkills = SKILL_GROUPS.flatMap((g) => g.items.map((i) => i.name));
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          name: SEO_CONFIG.title,
          description: SEO_CONFIG.description,
          inLanguage: 'fr-FR',
          mainEntity: { '@id': `${canonicalUrl}#person` },
        },
        {
          '@type': 'Person',
          '@id': `${canonicalUrl}#person`,
          name: PROFILE.name,
          givenName: PROFILE.firstName,
          familyName: PROFILE.lastName,
          alternateName: PROFILE.handle,
          jobTitle: `${PROFILE.role} (${yearsXp}+ ans d'expérience)`,
          description: `${PROFILE.bio} (${age} ans, ${yearsXp} ans d'expérience depuis ${getCareerStartYear()}).`,
          url: canonicalUrl,
          email: `mailto:${PROFILE.email}`,
          sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl].filter(Boolean),
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Toulouse',
            addressCountry: 'FR',
          },
          knowsAbout: allSkills,
          knowsLanguage: LANGUAGES.map((l) => l.name),
          alumniOf: EDUCATION.map((e) => ({
            '@type': 'EducationalOrganization',
            name: e.institution,
          })),
          hasCredential: CERTIFICATIONS.map((c) => ({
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
