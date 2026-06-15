import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

// ─────────────────────────────────────────────────────────────────────────────
// HOST (shell) — Module Federation avec Vite
//
// Le shell ne contient AUCUN code Todo. Au runtime, il télécharge le
// `remoteEntry.js` de chaque remote puis importe leurs composants exposés
// comme s'ils étaient locaux (`import('mfe_todo_list/TodoList')`).
//
// `shared` garantit qu'une SEULE copie de React est chargée (singleton),
// partagée entre le host et les remotes : indispensable pour que les hooks
// React fonctionnent à travers les frontières des micro-frontends.
// ─────────────────────────────────────────────────────────────────────────────
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      // Les remotes sont identifiés par un nom + l'URL de leur remoteEntry.
      remotes: {
        mfe_todo_list: {
          type: 'module',
          name: 'mfe_todo_list',
          entry: 'http://localhost:5101/remoteEntry.js',
        },
        mfe_todo_form: {
          type: 'module',
          name: 'mfe_todo_form',
          entry: 'http://localhost:5102/remoteEntry.js',
        },
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
      },
    }),
  ],
  // Module Federation a besoin d'un target moderne (top-level await, etc.).
  build: { target: 'chrome89' },
  server: { port: 5100, strictPort: true, origin: 'http://localhost:5100' },
});
