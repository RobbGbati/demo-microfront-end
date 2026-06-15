# Démos Micro-Frontend — Angular · React · Next.js

Trois mini-applications **indépendantes** qui implémentent **le même concept métier (une app Todo)**
découpé en **micro-frontends**, chacune avec l'approche **idiomatique** de son écosystème.

L'objectif est **pédagogique** : comparer côte à côte trois façons de faire du micro-frontend
sur un cas identique.

> 📘 **À lire d'abord** : [`docs/guide-micro-frontend.md`](docs/guide-micro-frontend.md) —
> utilité d'une archi micro-frontend, quand l'utiliser (ou l'éviter), et les fichiers
> de config à surveiller par framework.

---

## C'est quoi un micro-frontend ?

Un micro-frontend applique les idées des micro-services au **front** : on découpe une grande
application en **morceaux autonomes** (les *remotes* / *zones*), développés et parfois déployés
séparément, qu'une application **conteneur** (le *shell* / *host*) **compose** à l'écran.

Bénéfices visés : équipes indépendantes, déploiements isolés, montée en charge du codebase,
voire mélange de frameworks. Coût : complexité d'intégration, partage d'état et de dépendances.

Le cas commun ici :

```
            ┌─────────────────────────────┐
            │           Shell / Host       │
            │   (compose les morceaux)     │
            └───────────────┬─────────────┘
              ┌─────────────┴─────────────┐
              ▼                           ▼
      ┌───────────────┐          ┌───────────────┐
      │ mfe-todo-list │          │ mfe-todo-form │
      │   (affiche)   │◄────────►│   (ajoute)    │
      └───────────────┘  état    └───────────────┘
                         partagé
```

---

## Les trois approches

| Dossier    | Mécanique               | Couplage          | Cross-framework | Partage d'état            | Grain         |
|------------|-------------------------|-------------------|-----------------|---------------------------|---------------|
| `angular/` | **Native Federation**   | runtime, fort     | oui             | direct (mémoire, signals) | composant     |
| `react/`   | **Module Federation** (Vite) | runtime, fort | oui             | direct (mémoire, store)   | composant     |
| `nextjs/`  | **Multi-Zones**         | aucun (apps séparées) | oui mais lourd | indirect (`localStorage`) | route / page  |

```mermaid
graph TD
  subgraph Angular["angular/ — Native Federation"]
    AS[shell] -->|loadRemoteModule runtime| AL[mfe-todo-list]
    AS -->|loadRemoteModule runtime| AF[mfe-todo-form]
  end
  subgraph React["react/ — Module Federation (Vite)"]
    RS[shell] -->|import remote runtime| RL[mfe-todo-list]
    RS -->|import remote runtime| RF[mfe-todo-form]
  end
  subgraph Next["nextjs/ — Multi-Zones"]
    NS[shell] -->|rewrites| NL[zone /todos]
    NS -->|rewrites| NF[zone /add]
  end
```

### Différence clé sur le partage d'état
- **Module / Native Federation** : les remotes s'exécutent dans **le même runtime JS** que le host.
  On peut partager un store **en mémoire** (singleton) → l'ajout dans le form se reflète instantanément dans la liste.
- **Multi-Zones** : chaque zone est une **app Next.js séparée** (autre process / déploiement).
  Pas de mémoire commune → le partage passe par `localStorage` (ou un back-end). Bonne illustration des limites.

---

## Lancer les démos

Chaque démo a son propre README détaillé. Résumé :

| Démo     | Commande (par projet)              | Ports                         | URL d'entrée            |
|----------|------------------------------------|-------------------------------|-------------------------|
| Angular  | `npm install` puis `npm start`     | shell 4200 · list 4201 · form 4202 | http://localhost:4200 |
| React    | `npm install` puis `npm run dev`   | shell 5100 · list 5101 · form 5102 | http://localhost:5100 |
| Next.js  | `npm install` puis `npm run dev`   | shell 3000 · list 3001 · form 3002 | http://localhost:3000 |

> Démarrer **les remotes/zones AVANT le shell** : le host a besoin que les remotes servent leur
> `remoteEntry` (Angular/React) ou que les zones répondent (Next.js).

Voir : [`angular/README.md`](angular/README.md) · [`react/README.md`](react/README.md) · [`nextjs/README.md`](nextjs/README.md)

---

## Structure

```
.
├── angular/   # Native Federation : shell + mfe-todo-list + mfe-todo-form
├── react/     # Module Federation (Vite) : shell + mfe-todo-list + mfe-todo-form
└── nextjs/    # Multi-Zones : shell + mfe-todo-list + mfe-todo-form
```
