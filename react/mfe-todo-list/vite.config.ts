import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

// ─────────────────────────────────────────────────────────────────────────────
// REMOTE mfe-todo-list — expose le composant <TodoList> via Module Federation.
// Le build (et le dev server) produit un `remoteEntry.js` que le shell charge.
// `react`/`react-dom` sont déclarés `singleton` pour partager l'instance React
// du host (sinon les hooks plantent à travers les frontières).
// ─────────────────────────────────────────────────────────────────────────────
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'mfe_todo_list',
      filename: 'remoteEntry.js',
      exposes: {
        './TodoList': './src/TodoList.tsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
      },
    }),
  ],
  build: { target: 'chrome89' },
  server: { port: 5101, strictPort: true, origin: 'http://localhost:5101' },
  preview: { port: 5101, strictPort: true },
});
