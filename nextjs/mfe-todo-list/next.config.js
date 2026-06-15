/** @type {import('next').NextConfig} */

// ─────────────────────────────────────────────────────────────────────────────
// ZONE "liste" — app Next.js autonome, intégrée par le shell sous /todos.
//
// `basePath` : toutes les routes de cette zone vivent sous /todos
//   -> app/page.tsx est servi à l'URL /todos.
// `assetPrefix` : les assets (_next/...) sont préfixés par /todos pour que le
//   shell sache les router vers cette zone (sinon collision avec le shell).
// ─────────────────────────────────────────────────────────────────────────────
const nextConfig = {
  basePath: '/todos',
  assetPrefix: '/todos',
};

module.exports = nextConfig;
