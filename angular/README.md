# Démo Angular — Native Federation

Implémentation micro-frontend **idiomatique pour Angular** (Angular **21**, zoneless
par défaut) avec
[`@angular-architects/native-federation`](https://www.npmjs.com/package/@angular-architects/native-federation)
(au-dessus du standard [Native Federation](https://www.npmjs.com/package/@softarc/native-federation),
basé sur l'`esbuild`/`application` builder).

Le **shell (host)** ne contient aucun code Todo. Au runtime, il télécharge le
`remoteEntry.json` de chaque remote, puis charge leurs composants exposés via
`loadRemoteModule(...)`.

> Convention v20+ : fichiers sans suffixe `.component` (`app.ts`, `todo-list.ts`)
> et classes sans suffixe (`App`, `TodoList`, `TodoForm`).

```
┌──────────────────────────────────────────────┐
│  shell (host) · http://localhost:4200          │
│  détient le TodoStore (signals)                │
│                                                │
│   loadRemoteModule('mfe-todo-form','./TodoForm')│
│   loadRemoteModule('mfe-todo-list','./TodoList')│
└───────────────┬───────────────┬───────────────┘
                │ runtime        │ runtime
                ▼                ▼
   ┌─────────────────────┐  ┌─────────────────────┐
   │ mfe-todo-form :4202  │  │ mfe-todo-list :4201  │
   │ expose ./TodoForm    │  │ expose ./TodoList    │
   └─────────────────────┘  └─────────────────────┘
```

```mermaid
graph TD
  Shell["shell (host) :4200<br/>TodoStore (signals)"]
  Form["mfe-todo-form :4202<br/>expose ./TodoForm"]
  List["mfe-todo-list :4201<br/>expose ./TodoList"]
  Shell -->|"loadRemoteModule (runtime)"| Form
  Shell -->|"loadRemoteModule (runtime)"| List
  Shell -.->|"[store] input (même instance)"| Form
  Shell -.->|"[store] input (même instance)"| List
  Form -->|"store.add()"| Store[("État partagé")]
  List -->|"store.todos()"| Store
```

## Comment marche le partage d'état

Tous les micro-frontends s'exécutent dans **le même runtime JS** (bénéfice clé de
Native/Module Federation). Le shell crée **une seule** instance de `TodoStoreService`
(signals Angular) et la passe **aux deux remotes** via `NgComponentOutlet` + `inputs` :

```ts
// shell/src/app/app.ts
readonly remoteInputs = { store: this.store }; // même objet pour les 2 remotes
```

```html
<ng-container *ngComponentOutlet="formComponent(); inputs: remoteInputs" />
<ng-container *ngComponentOutlet="listComponent(); inputs: remoteInputs" />
```

Les remotes ne dépendent que de l'interface `TodoStore` (couplage faible) — pas de
l'implémentation du shell. Ajouter une tâche dans `mfe-todo-form` met donc
instantanément à jour `mfe-todo-list`.

> **Zoneless** : la détection de changement est pilotée par les signals (lecture
> `store.todos()` dans le template) et par les listeners d'événements. Aucun
> `zone.js` requis.

## Fichiers clés

| Fichier | Rôle |
|---------|------|
| `shell/public/federation.manifest.json` | URLs des remotes (`remoteEntry.json`) |
| `shell/src/app/app.ts` | charge les remotes + détient le store |
| `shell/src/app/todo.store.ts` | état partagé (signals) |
| `mfe-todo-*/federation.config.js` | `name` + `exposes` du remote |
| `mfe-todo-list/src/app/todo-list.ts` | composant exposé `./TodoList` (classe `TodoList`) |
| `mfe-todo-form/src/app/todo-form.ts` | composant exposé `./TodoForm` (classe `TodoForm`) |
| `mfe-todo-*/src/main.ts` | `initFederation()` puis `import('./bootstrap')` |

## Lancer

> Requiert **Node ≥ 24** (Angular 21). Pour Angular 22, il faudrait Node ≥ 24.15.

Installer les dépendances dans **chaque** projet :

```bash
cd shell && npm install
cd ../mfe-todo-list && npm install
cd ../mfe-todo-form && npm install
```

Démarrer les **remotes d'abord**, puis le shell (3 terminaux) :

```bash
# terminal 1
cd mfe-todo-list && npm start      # http://localhost:4201

# terminal 2
cd mfe-todo-form && npm start      # http://localhost:4202

# terminal 3
cd shell && npm start              # http://localhost:4200
```

Ouvrir **http://localhost:4200**. Ajouter une tâche via le formulaire (remote form)
→ elle apparaît dans la liste (remote list), via l'état partagé du shell.

Chaque remote se lance aussi **seul** (`http://localhost:4201` / `:4202`) avec un
store local de démonstration.

## Vérifier

- `npm run build` réussit dans les 3 projets.
- `http://localhost:4201/remoteEntry.json` renvoie un JSON avec `"name": "mfe-todo-list"` et l'expose `./TodoList`.
- Dans le shell, ajouter une tâche dans le form se reflète dans la liste (preuve de l'état partagé en mémoire).
