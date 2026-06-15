/** @type {import('next').NextConfig} */

// ─────────────────────────────────────────────────────────────────────────────
// SHELL (zone principale) — approche Multi-Zones de Next.js.
//
// Le shell route certains chemins vers d'AUTRES applications Next.js (les zones)
// via `rewrites`. Pour l'utilisateur, tout vit sous le même domaine
// (http://localhost:3000), mais chaque zone est une app séparée et déployée à part.
//
// Chaque règle couvre le chemin ET ses assets statiques (`:path+`).
// ─────────────────────────────────────────────────────────────────────────────
const LIST_DOMAIN = process.env.LIST_DOMAIN || 'http://localhost:3001';
const FORM_DOMAIN = process.env.FORM_DOMAIN || 'http://localhost:3002';

const nextConfig = {
  async rewrites() {
    return [
      // Zone "liste" (basePath /todos dans son next.config)
      { source: '/todos', destination: `${LIST_DOMAIN}/todos` },
      { source: '/todos/:path+', destination: `${LIST_DOMAIN}/todos/:path+` },
      // Zone "formulaire" (basePath /add)
      { source: '/add', destination: `${FORM_DOMAIN}/add` },
      { source: '/add/:path+', destination: `${FORM_DOMAIN}/add/:path+` },
    ];
  },
};

module.exports = nextConfig;
