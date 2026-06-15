# Démo React — Module Federation (Vite)

Implémentation micro-frontend **idiomatique pour React + Vite** avec
[`@module-federation/vite`](https://github.com/module-federation/vite) (le plugin
officiel de l'organisation Module Federation).

Le **shell (host)** ne contient aucun code Todo. Au runtime, il charge le
`remoteEntry.js` de chaque remote puis importe leurs composants exposés via
`import('mfe_todo_list/TodoList')` (avec `React.lazy` + `<Suspense>`).

```
┌──────────────────────────────────────────────┐
│  shell (host) · http://localhost:5100          │
│  détient l'état todos (useState)               │
│                                                │
│   lazy(() => import('mfe_todo_form/TodoForm'))  │
│   lazy(() => import('mfe_todo_list/TodoList'))  │
└───────────────┬───────────────┬───────────────┘
                │ runtime        │ runtime
                ▼                ▼
   ┌─────────────────────┐  ┌─────────────────────┐
   │ mfe-todo-form :5102  │  │ mfe-todo-list :5101  │
   │ expose ./TodoForm    │  │ expose ./TodoList    │
   └─────────────────────┘  └─────────────────────┘
```

```mermaid
graph TD
  Shell["shell (host) :5100<br/>état todos (useState)"]
  Form["mfe-todo-form :5102<br/>expose ./TodoForm"]
  List["mfe-todo-list :5101<br/>expose ./TodoList"]
  Shell -->|"import() runtime"| Form
  Shell -->|"import() runtime"| List
  Shell -.->|"props onAdd"| Form
  Shell -.->|"props todos / onToggle / onRemove"| List
  Form -->|"onAdd(text)"| Shell
  List -->|"affiche todos"| Shell
```

## Comment marche le partage d'état

Les remotes s'exécutent dans **le même runtime React** que le host (c'est pourquoi
`react`/`react-dom` sont déclarés `singleton` dans `shared` — une seule instance,
sinon les hooks cassent à travers les frontières).

L'état vit dans le **host** (`useState`) et est partagé via des **props** :
le form le modifie (`onAdd`), la liste le lit (`todos`). C'est le pattern
« lifting state up » appliqué aux micro-frontends. Ajouter dans `mfe-todo-form`
met donc à jour `mfe-todo-list` instantanément.

> Les composants exposés restent ainsi **purement présentationnels** et réutilisables.

## Fichiers clés

| Fichier | Rôle |
|---------|------|
| `shell/vite.config.ts` | déclare les `remotes` (URLs des `remoteEntry.js`) + `shared` |
| `shell/src/App.tsx` | charge les remotes (lazy) + détient l'état |
| `shell/src/remotes.d.ts` | types des modules distants |
| `mfe-todo-list/vite.config.ts` | `exposes: { './TodoList': ... }` |
| `mfe-todo-form/vite.config.ts` | `exposes: { './TodoForm': ... }` |
| `mfe-todo-list/src/TodoList.tsx` | composant exposé (présentationnel) |
| `mfe-todo-form/src/TodoForm.tsx` | composant exposé (présentationnel) |

## Lancer

Installer dans **chaque** projet :

```bash
cd shell && npm install
cd ../mfe-todo-list && npm install
cd ../mfe-todo-form && npm install
```

Démarrer les **remotes d'abord**, puis le shell (3 terminaux) :

```bash
# terminal 1
cd mfe-todo-list && npm run dev    # http://localhost:5101

# terminal 2
cd mfe-todo-form && npm run dev    # http://localhost:5102

# terminal 3
cd shell && npm run dev            # http://localhost:5100
```

Ouvrir **http://localhost:5100**. Ajouter une tâche via le formulaire (remote form)
→ elle apparaît dans la liste (remote list), via l'état du host.

Chaque remote se lance aussi **seul** (`:5101` / `:5102`) avec un état local de démo.

## Vérifier

- `npm run build` réussit dans les 3 projets et génère `dist/remoteEntry.js` côté remotes.
- `http://localhost:5101/remoteEntry.js` est servi par le dev server du remote list.
- Dans le shell, ajouter une tâche dans le form se reflète dans la liste.
