import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DesignVault AI',
  description: 'Plataforma de diseño con IA para sublimación y productos personalizados',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
