# Guide — Architecture Micro-Frontend

Doc pédagogique transverse aux 3 démos (`angular/`, `react/`, `nextjs/`).
Trois sujets : **à quoi ça sert**, **quand l'utiliser (ou pas)**, et **les fichiers
de config à surveiller** par framework.

---

## 1. À quoi sert une archi micro-frontend ?

Un micro-frontend (MFE) applique au **front** les idées des micro-services : on
découpe une grande application en **morceaux autonomes** (les *remotes* / *zones*),
qu'une application **conteneur** (le *shell* / *host*) **compose** à l'écran.

### Bénéfices

| Bénéfice | Explication |
|----------|-------------|
| **Équipes indépendantes** | Chaque équipe possède son MFE de bout en bout (code, tests, déploiement). |
| **Déploiements isolés** | Livrer un MFE sans redéployer toute l'app → cycles plus courts, moins de risque. |
| **Scalabilité du codebase** | Le monolithe front devient plusieurs bases plus petites, plus faciles à raisonner. |
| **Isolation des pannes** | Un MFE qui plante peut être remplacé par un fallback sans casser le reste. |
| **Mix technologique** | Possibilité de cohabiter plusieurs frameworks / versions (migration progressive). |
| **Réutilisation** | Un même MFE (ex. panier, recherche) servi dans plusieurs apps. |

### Coûts (à assumer en connaissance de cause)

- **Complexité d'intégration** : routing, chargement runtime, versions de dépendances partagées.
- **Partage d'état** plus difficile (voir la comparaison plus bas).
- **Duplication possible** (dépendances, types, design system) → poids, incohérences.
- **Observabilité / debug** répartis sur plusieurs apps.
- **Surcoût d'outillage et de CI/CD**.

> Règle d'or : le MFE résout un problème **organisationnel** (plusieurs équipes /
> plusieurs cycles de livraison) avant d'être un problème technique. Sans ce besoin,
> il ajoute surtout de la complexité.

---

## 2. Quand l'utiliser — et quand l'éviter

### ✅ Bons cas

- **Plusieurs équipes** travaillent sur le même produit et se gênent dans un monolithe.
- Besoin de **déploiements indépendants** (une équipe livre sans bloquer les autres).
- **Migration progressive** d'un framework/version vers un autre (ex. AngularJS → Angular, ou intégrer du React dans de l'existant).
- **Grande application** (ex. back-office, plateforme) découpable en domaines clairs.
- **Réutilisation** d'un module à travers plusieurs applications.

### ❌ Mauvais cas (préférer un monolithe / monorepo modulaire)

- **Petite ou moyenne app**, une seule équipe → le coût dépasse le gain.
- Besoin de **partage d'état lourd et permanent** entre morceaux → friction.
- Équipe **junior sur l'archi front** / pas de plateforme CI/CD mûre.
- On veut juste « séparer le code » → un **monorepo** (Nx, Turborepo) ou de simples
  **librairies/packages** suffisent souvent, sans le runtime MFE.

### Alternatives plus légères avant de sauter le pas

- **Monorepo modulaire** (Nx, Turborepo) : séparation du code, build unique.
- **Librairies de composants partagées** (npm interne / design system).
- **Lazy loading** natif du framework (routes/feature modules).

---

## 3. Choisir une mécanique d'intégration

| Mécanique | Couplage | Cross-framework | Partage d'état | Grain | Démo |
|-----------|----------|-----------------|----------------|-------|------|
| **Module Federation** (Webpack/Vite) | runtime, fort | oui | direct (mémoire) | composant | `react/` |
| **Native Federation** (Angular) | runtime, fort | oui | direct (mémoire) | composant | `angular/` |
| **Web Components** | runtime, faible | oui (natif W3C) | events DOM | composant | — |
| **Multi-Zones** (Next.js) | aucun (apps séparées) | oui mais lourd | indirect (back-end / `localStorage`) | route/page | `nextjs/` |
| **iframes** | aucun | oui | postMessage | page | — |

**Lecture rapide** :
- Composition fine + état partagé en mémoire → **Module/Native Federation**.
- Découpage par grandes sections/routes, équipes très autonomes → **Multi-Zones**.
- Isolation maximale, intégration de tiers → **Web Components** ou **iframes**.

---

## 4. Fichiers de config à surveiller, par framework

### 4.1 Angular — Native Federation (`angular/`)

| Fichier | À surveiller |
|---------|--------------|
| `federation.config.js` (chaque app) | `name` (identifie le remote), `exposes` (chemins exposés → ce que le host peut importer), `shared` (deps partagées en `singleton`), `skip` / `features.ignoreUnusedDeps`. |
| `public/federation.manifest.json` (host) | Map `nom du remote → URL du remoteEntry.json`. **Erreur classique** : mauvaise URL/port → le remote ne charge pas. |
| `src/main.ts` | Doit faire `initFederation()` **avant** `import('./bootstrap')`. L'ordre est critique. |
| `src/bootstrap.ts` | Le vrai `bootstrapApplication(...)`, séparé pour laisser la fédération s'initialiser d'abord. |
| `angular.json` | Builder basculé sur `@angular-architects/native-federation:build` + cible `serve-original` qui porte le **vrai port**. |

Points d'attention :
- **Versions partagées** : `shared` en `singleton: true` + `strictVersion` → un mismatch de version d'Angular entre host et remote casse le runtime.
- Le `name` du remote doit **correspondre** à la clé du `federation.manifest.json` et au 1er argument de `loadRemoteModule('name', './X')`.
- L'`exposes` pointe vers un fichier **composant** ; la classe exposée est lue côté host (`m.TodoList`).

### 4.2 React — Module Federation avec Vite (`react/`)

| Fichier | À surveiller |
|---------|--------------|
| `vite.config.ts` (remote) | `federation({ name, filename: 'remoteEntry.js', exposes, shared })`. `exposes` = chemins → fichiers. |
| `vite.config.ts` (host) | `federation({ name, remotes: { nom: { type:'module', name, entry: 'http://…/remoteEntry.js' } }, shared })`. |
| `shared` (host + remotes) | `react` / `react-dom` en `singleton: true` + `requiredVersion`. **Indispensable** : sinon plusieurs instances de React → les hooks plantent. |
| `build.target` | Doit être moderne (ex. `chrome89`) pour le top-level await de la fédération. |
| `server.origin` / `server.port` | Le remote doit servir son `remoteEntry.js` à l'URL exacte référencée par le host. |
| `src/remotes.d.ts` (host) | Déclarations TS des modules distants (`declare module 'mfe_x/Comp'`) — sinon erreurs de type. |

Points d'attention :
- Le **nom du remote** dans le host (`remotes.<clé>`) doit matcher l'`import('clé/Expose')`.
- Démarrer **les remotes avant le host** (le host fetch leur `remoteEntry.js`).
- `@module-federation/vite` (org officielle) préféré à `@originjs/vite-plugin-federation` (plus à jour, React 19).

### 4.3 Next.js — Multi-Zones (`nextjs/`)

| Fichier | À surveiller |
|---------|--------------|
| `next.config.js` (shell) | `rewrites()` : pour **chaque** chemin de zone, une règle pour le chemin **et** ses assets (`/zone/:path+`). `destination` = URL complète de la zone. |
| `next.config.js` (zone) | `basePath` **et** `assetPrefix` = le préfixe de la zone (ex. `/todos`). **Sans `assetPrefix`** → collisions d'assets `_next/` avec le shell. |
| `.env.local` (shell) | `LIST_DOMAIN` / `FORM_DOMAIN` : URLs des zones (prod ou localhost). |
| `lib/*` partagé | En Multi-Zones, **pas de mémoire commune** : le partage d'état passe par un canal externe (ici `localStorage`, en prod plutôt un back-end/API). |

Points d'attention :
- Les **chemins doivent être uniques** par zone (sinon conflit de routing).
- Navigation **inter-zones** = `<a>` (full page load) ; **intra-zone** = `<Link>` (soft nav).
- Le partage `localStorage` ne marche que sous la **même origine** (via le shell) — pas en accédant la zone en direct.
- Grain de découpage = **route/section**, pas composant : ne pas attendre du Multi-Zones un partage d'état fin en mémoire.

---

## 5. Check-list avant de se lancer

- [ ] Le besoin est-il **organisationnel** (plusieurs équipes / cycles de livraison) ?
- [ ] Un **monorepo** ou de simples **librairies** ne suffiraient-ils pas ?
- [ ] Quel **grain** : composant (Federation) ou route (Multi-Zones) ?
- [ ] Comment **partager l'état** et le **design system** sans dupliquer ?
- [ ] **Versions** des deps partagées maîtrisées (singletons) ?
- [ ] **CI/CD** prête pour des déploiements indépendants + tests d'intégration ?
- [ ] Stratégie de **fallback** si un MFE est indisponible ?

---

Voir aussi le [README racine](../README.md) et les README de chaque démo :
[`angular/`](../angular/README.md) · [`react/`](../react/README.md) · [`nextjs/`](../nextjs/README.md).
