import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MFE Todo — Next.js Multi-Zones',
  description: 'Démo micro-frontend avec Next.js Multi-Zones',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
