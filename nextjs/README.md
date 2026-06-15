# Démo Next.js — Multi-Zones

Implémentation micro-frontend **idiomatique pour Next.js** avec
[**Multi-Zones**](https://nextjs.org/docs/app/guides/multi-zones), l'approche
officielle de Next.js.

Contrairement à Module/Native Federation (React, Angular), **chaque zone est une
app Next.js complète et séparée**. Le **shell** route certains chemins vers les
zones via `rewrites`. Pour l'utilisateur, tout vit sous un seul domaine
(http://localhost:3000) — mais les zones sont développées et déployées
indépendamment. Le grain de découpage est la **route/section**, pas le composant.

```
                http://localhost:3000  (shell)
                          │  rewrites
        ┌─────────────────┼──────────────────┐
        │ /                │ /todos           │ /add
        ▼                  ▼                  ▼
   ┌──────────┐     ┌──────────────┐   ┌──────────────┐
   │  shell    │     │ zone liste    │   │ zone form     │
   │  :3000    │     │ :3001 (/todos)│   │ :3002 (/add)  │
   └──────────┘     └──────────────┘   └──────────────┘
        └───────── localStorage partagé (même origine) ─────────┘
```

```mermaid
graph TD
  User((Utilisateur)) -->|http://localhost:3000| Shell["shell :3000"]
  Shell -->|"rewrite /todos"| List["zone liste :3001<br/>basePath /todos"]
  Shell -->|"rewrite /add"| Form["zone form :3002<br/>basePath /add"]
  Form -. "localStorage (même origine)" .-> Store[("mfe-todos")]
  List -. "localStorage (même origine)" .-> Store
  Shell -. "lit le compteur" .-> Store
```

## Comment marche le partage d'état

⚠️ **Point pédagogique clé.** Les zones sont des apps **séparées** : elles ne
partagent **aucune mémoire** (pas de store en RAM commun comme avec Module
Federation). Le partage passe par un canal externe — ici **`localStorage`**.

Ça fonctionne uniquement parce que toutes les zones sont servies sous la **même
origine** (`http://localhost:3000`) grâce aux `rewrites`. Si on ouvre une zone en
direct (`http://localhost:3001/todos`), elle utilise un autre `localStorage`.

> En production réelle, on partagerait plutôt l'état via un **back-end / API**.
> `localStorage` est ici la démonstration minimale de cette contrainte.

Synchronisation temps réel : `lib/useTodos.ts` écoute l'event `storage` (autres
onglets/zones) **et** un `CustomEvent` interne (onglet courant).

## Navigation entre zones

- **Inter-zones** (`/` ↔ `/todos` ↔ `/add`) : balise `<a>` → navigation « dure »
  (full page load), car on change d'application.
- **Intra-zone** : on utiliserait `<Link>` de Next pour du soft navigation.

## Fichiers clés

| Fichier | Rôle |
|---------|------|
| `shell/next.config.js` | `rewrites()` vers les zones (via `LIST_DOMAIN` / `FORM_DOMAIN`) |
| `mfe-todo-list/next.config.js` | `basePath` + `assetPrefix` = `/todos` |
| `mfe-todo-form/next.config.js` | `basePath` + `assetPrefix` = `/add` |
| `*/lib/todoStorage.ts` | état partagé via localStorage (dupliqué) |
| `*/lib/useTodos.ts` | hook de synchronisation |
| `*/app/page.tsx` | pages des zones / accueil shell |

## Lancer

Installer dans **chaque** projet :

```bash
cd shell && npm install
cd ../mfe-todo-list && npm install
cd ../mfe-todo-form && npm install
```

Démarrer les **3 apps** (3 terminaux) :

```bash
# terminal 1 — zone liste
cd mfe-todo-list && npm run dev    # http://localhost:3001

# terminal 2 — zone formulaire
cd mfe-todo-form && npm run dev    # http://localhost:3002

# terminal 3 — shell (point d'entrée)
cd shell && npm run dev            # http://localhost:3000
```

> Le shell lit `LIST_DOMAIN` / `FORM_DOMAIN` (défauts : `localhost:3001` /
> `localhost:3002`). Pour personnaliser, copier `shell/.env.local.example` en
> `shell/.env.local`.

**Toujours passer par http://localhost:3000** (le shell) pour que le localStorage
partagé fonctionne :

1. Aller sur **Ajouter** (`/add`), saisir une tâche.
2. Aller sur **Liste** (`/todos`) : la tâche apparaît.
3. Revenir à **Accueil** : le compteur reflète l'état partagé.

## Vérifier

- `npm run build` réussit dans les 3 apps.
- http://localhost:3000/todos et /add affichent bien les zones (servies par 3001/3002).
- Une tâche ajoutée dans `/add` apparaît dans `/todos` (état partagé via localStorage).
