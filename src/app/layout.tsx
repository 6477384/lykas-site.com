import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Lykas Visual — Лучший клиент для Minecraft 1.21.4',
  description: 'Современный Fabric клиент с +100 FPS, красивыми визуалами, кастомным HUD и QoL функциями. Бесплатно, без читов.',
  keywords: ['Minecraft', 'Fabric', 'Client', 'Lykas Visual', 'FPS Boost', 'PvP', '1.21.4'],
  authors: [{ name: 'Lykas Visual Team' }],
  openGraph: {
    title: 'Lykas Visual — Лучший клиент для Minecraft 1.21.4',
    description: 'Современный Fabric клиент с +100 FPS, красивыми визуалами и QoL функциями',
    type: 'website',
    locale: 'ru_RU',
    siteName: 'Lykas Visual',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lykas Visual',
    description: 'Лучший клиент для Minecraft 1.21.4',
  },
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-lykas-bg text-lykas-text antialiased">
        {children}
      </body>
    </html>
  );
}