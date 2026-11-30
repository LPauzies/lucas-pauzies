# Lucas Pauzies — Portfolio 3D (Vue 3 & Three.js)

Portfolio 3D interactif et futuriste inspiré de l'architecture IA, développé avec **Vue 3**, **TypeScript**, **Three.js** et **Tailwind CSS v4**.

## Fonctionnalités

- **Scène 3D interactive temps réel** : Cœur Neural PBR multi-composants avec shader harmonique personnalisé, terrain topographique procédural, 7 balises orbitales cliquables, conduits synaptiques animés, vue éclatée progressive, 3 finitions matériaux et 3 vues caméra.
- **Audio procédural Web Audio API** : Ambiance harmonique et retours sonores générés à la volée (activables à la demande).
- **Données 100% éditables via JSON** : Modifiez uniquement [`src/data/portfolio.json`](src/data/portfolio.json) pour mettre à jour votre profil, vos expériences, compétences, formations, certifications, langues et passions. L'âge (`birthDate`) et le nombre d'années d'expérience (`careerStartDate`) sont calculés automatiquement.
- **SEO Google & découvrabilité LLM** : Balises OpenGraph, Twitter Cards, données structurées Schema.org (`ProfilePage` + `Person` JSON-LD synchronisées dynamiquement), fallback sémantique `<noscript>`, [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml) et [`public/llms.txt`](public/llms.txt).
- **CI/CD GitHub Pages** : Workflow [`.github/workflows/cicd.yml`](.github/workflows/cicd.yml) déclenché automatiquement à chaque merge sur `master` ou `main`, avec détection automatique du chemin de base (`github.io/<repo>/` puis `/` dès l'ajout d'un nom de domaine personnalisé).

## Développement local

```bash
npm install
npm run dev
```

## Vérification & Build

```bash
npm run lint
npm run build
```

## Déploiement GitHub Pages

1. Dans les paramètres du dépôt GitHub (**Settings → Pages**), sélectionnez **Source: GitHub Actions**.
2. À chaque push ou merge sur `master` (ou `main`), le pipeline vérifie les types TypeScript (`vue-tsc`), compile le projet Vite et déploie automatiquement sur GitHub Pages.
3. Lorsque vous ajouterez un nom de domaine personnalisé dans **Settings → Pages → Custom domain**, le workflow basculera automatiquement sur `VITE_BASE_PATH="/"` sans aucune modification de code.
