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
    label: 'Obsidienne & Ambre',
    swatchPrimary: '#181D2B',
    swatchAccent: '#F59E0B',
    backgroundHex: 0x07090f,
    metalHex: 0xb8c4d6,
    darkChassisHex: 0x161b26,
    accentHex: 0xf59e0b,
    secondaryHex: 0x38bdf8,
    coreHex: 0x1e293b,
    glassTintHex: 0xcbe4ff,
    accentCss: '#F59E0B',
  },
  {
    id: 'polar-titanium',
    label: 'Titane Polaire',
    swatchPrimary: '#243044',
    swatchAccent: '#38BDF8',
    backgroundHex: 0x080c14,
    metalHex: 0xdbe6f5,
    darkChassisHex: 0x1c2536,
    accentHex: 0x38bdf8,
    secondaryHex: 0x818cf8,
    coreHex: 0x172554,
    glassTintHex: 0xe0f2fe,
    accentCss: '#38BDF8',
  },
  {
    id: 'carbon-gold',
    label: 'Carbone & Or',
    swatchPrimary: '#1C1917',
    swatchAccent: '#EAB308',
    backgroundHex: 0x090807,
    metalHex: 0xd6cfc7,
    darkChassisHex: 0x1c1917,
    accentHex: 0xeab308,
    secondaryHex: 0xf97316,
    coreHex: 0x292524,
    glassTintHex: 0xfef3c7,
    accentCss: '#EAB308',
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

export const PORTFOLIO_NODES: PortfolioNodeConfig[] = [
  {
    id: 'me',
    index: '01',
    shortLabel: 'Profil',
    title: 'Identité & Vision',
    subtitle: `${PROFILE.role} · Architecture & Ingénierie IA`,
    orbitRadius: 4.15,
    orbitAngle: -Math.PI * 0.5,
    orbitHeight: 1.05,
    cameraPosition: [0.6, 2.2, 6.8],
    cameraTarget: [0, 0.7, -1.6],
    accentHex: 0xf59e0b,
  },
  {
    id: 'experiences',
    index: '02',
    shortLabel: 'Expériences',
    title: 'Parcours Professionnel',
    subtitle: 'Leadership technique, plateformes critiques et pipelines CI/CD',
    orbitRadius: 4.5,
    orbitAngle: -Math.PI * 0.14,
    orbitHeight: 0.45,
    cameraPosition: [5.9, 2.0, 4.1],
    cameraTarget: [1.8, 0.35, -0.5],
    accentHex: 0x38bdf8,
  },
  {
    id: 'skills',
    index: '03',
    shortLabel: 'Compétences',
    title: 'Compétences IT & IA',
    subtitle: 'Écosystème TypeScript, Vue 3, Cloud Native & systèmes intelligents',
    orbitRadius: 4.35,
    orbitAngle: Math.PI * 0.22,
    orbitHeight: -0.25,
    cameraPosition: [4.8, 1.5, 6.2],
    cameraTarget: [1.4, 0.0, 1.4],
    accentHex: 0xf59e0b,
  },
  {
    id: 'education',
    index: '04',
    shortLabel: 'Formation',
    title: 'Formation Académique',
    subtitle: 'Ingénierie informatique, systèmes distribués et fondations mathématiques',
    orbitRadius: 4.2,
    orbitAngle: Math.PI * 0.58,
    orbitHeight: 0.8,
    cameraPosition: [-1.4, 2.6, 7.2],
    cameraTarget: [-0.6, 0.5, 1.7],
    accentHex: 0x60a5fa,
  },
  {
    id: 'certifications',
    index: '05',
    shortLabel: 'Certifications',
    title: 'Certifications & Standards',
    subtitle: 'Cloud, DevOps, sécurité applicative et excellence opérationnelle',
    orbitRadius: 4.45,
    orbitAngle: Math.PI * 0.92,
    orbitHeight: 0.1,
    cameraPosition: [-6.1, 1.9, 4.6],
    cameraTarget: [-1.9, 0.2, 0.5],
    accentHex: 0xfbbf24,
  },
  {
    id: 'languages',
    index: '06',
    shortLabel: 'Langues',
    title: 'Langues & Communication',
    subtitle: 'Collaboration technique internationale et rédaction d’architecture',
    orbitRadius: 4.1,
    orbitAngle: Math.PI * 1.26,
    orbitHeight: 1.15,
    cameraPosition: [-5.3, 2.7, -3.5],
    cameraTarget: [-1.5, 0.65, -1.2],
    accentHex: 0x38bdf8,
  },
  {
    id: 'hobbies',
    index: '07',
    shortLabel: 'Passions',
    title: 'Exploration & Passions',
    subtitle: 'Veille IA, graphisme temps réel, open-source et sport d’endurance',
    orbitRadius: 4.3,
    orbitAngle: Math.PI * 1.62,
    orbitHeight: -0.15,
    cameraPosition: [2.2, 2.3, -6.7],
    cameraTarget: [0.8, 0.1, -1.8],
    accentHex: 0xf59e0b,
  },
];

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
