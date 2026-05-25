# Portfolio Orlando Toko — Next.js 14

Portfolio premium pour la recherche d'alternance Master Systèmes d'Information & Cloud à EPSI Paris, rentrée Septembre 2026.

## Démarrage

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

Pour un build de production :

```bash
npm run build
npm start
```

## Stack

- **Next.js 14** (App Router)
- **TypeScript 5**
- **Tailwind CSS 3** avec design tokens custom (palette nuit/cyan, fonts via `next/font`)
- **Framer Motion 11** pour les animations scroll-triggered
- **Lucide React** pour les icônes

## Structure

```
app/
  layout.tsx          # Layout racine + polices Google + métadonnées SEO
  page.tsx            # Page d'accueil (assemble tous les composants)
  globals.css         # Reset + variables CSS + animations clés (ambient, terminal, bars)

components/
  Navbar.tsx          # Navigation sticky avec indicateur de section active
  Hero.tsx            # Section hero (titre, terminal, dashboard, stats)
  Terminal.tsx        # Terminal animé en temps réel
  KpiCard.tsx         # Carte dashboard avec courbe SVG animée
  AnimatedCounter.tsx # Compteur animé déclenché au scroll
  Profile.tsx         # Section profil + soft skills
  Skills.tsx          # 5 cartes de compétences avec barres animées
  Timeline.tsx        # Parcours pro en timeline verticale
  Projects.tsx        # 5 projets avec KPIs
  ProjectVisuals.tsx  # Visuels SVG/HTML custom par catégorie (AI, BI, Cloud, NLP, DevOps)
  Certifications.tsx  # 5 certifications avec badges colorés
  Education.tsx       # 3 formations
  Objective.tsx       # Bloc objectif pro (cyan plein)
  Contact.tsx         # Formulaire + coordonnées
  Footer.tsx          # Footer 3 colonnes
  BackToTop.tsx       # Bouton flottant retour-haut
  SectionHead.tsx     # En-tête de section réutilisable

tailwind.config.ts    # Design tokens : couleurs, fonts, animations
next.config.js
tsconfig.json
postcss.config.js
```

## Design system

Tous les tokens sont dans `tailwind.config.ts` :

```ts
colors: {
  bg: { DEFAULT: '#07090f', 2: '#0a0e1a', 3: '#0e1424' },
  ink: { DEFAULT: '#e8ecf5', 2: '#a8b1c7', 3: '#6a7390' },
  cyan: { DEFAULT: '#00d9ff', 2: '#5ce1ff' },
  violet: '#7c5cff',
}
```

Typographies (chargées via `next/font/google` dans `layout.tsx`) :
- **Fraunces** — display (titres, italique éditorial)
- **Inter Tight** — corps de texte
- **JetBrains Mono** — éléments techniques (terminal, codes, labels)

## CV à télécharger

Pour rendre fonctionnel le bouton "Télécharger le CV", placer le PDF du CV dans `public/cv-orlando-toko.pdf`. Le lien dans `Hero.tsx` pointe déjà sur ce chemin.

## Déploiement

### Vercel (recommandé, zero-config)

```bash
npm i -g vercel
vercel deploy --prod
```

Ou via GitHub : `vercel.com` → New Project → Import repo → Deploy.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod
```

### Build statique (GitHub Pages / Cloudflare Pages)

Ajouter à `next.config.js` :

```js
const nextConfig = { output: "export" };
```

Puis `npm run build` génère un dossier `out/` à déployer.

## Personnaliser

### Changer le terminal

Éditer le tableau `SEQUENCE` au début de `components/Terminal.tsx`.

### Modifier les projets

Éditer le tableau `PROJECTS` dans `components/Projects.tsx`. Pour ajouter une nouvelle catégorie visuelle, créer un nouveau composant dans `ProjectVisuals.tsx`.

### Ajuster les couleurs

Tout est centralisé dans `tailwind.config.ts` (couleurs) et `app/globals.css` (variables CSS pour les éléments non-Tailwind comme les animations clés).

## Performance

- Polices avec `display: swap` + variables CSS (zero CLS)
- Toutes les animations en CSS pur ou via Framer Motion (GPU-accelerated)
- Pas d'images externes au-delà des polices Google
- Respect de `prefers-reduced-motion`
