import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

// ─────────────────────────────────────────────────────────────────────────────
// REMOTE mfe-todo-form — expose le composant <TodoForm> via Module Federation.
// ─────────────────────────────────────────────────────────────────────────────
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'mfe_todo_form',
      filename: 'remoteEntry.js',
      exposes: {
        './TodoForm': './src/TodoForm.tsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
      },
    }),
  ],
  build: { target: 'chrome89' },
  server: { port: 5102, strictPort: true, origin: 'http://localhost:5102' },
  preview: { port: 5102, strictPort: true },
});
