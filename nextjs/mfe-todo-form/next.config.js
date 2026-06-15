/** @type {import('next').NextConfig} */

// ─────────────────────────────────────────────────────────────────────────────
// ZONE "formulaire" — app Next.js autonome, intégrée par le shell sous /add.
// Voir la zone "liste" pour l'explication de basePath / assetPrefix.
// ─────────────────────────────────────────────────────────────────────────────
const nextConfig = {
  basePath: '/add',
  assetPrefix: '/add',
};

module.exports = nextConfig;
