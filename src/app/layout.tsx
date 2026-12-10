import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'test-december-9-9pm',
  description: "prueba servicio diciembre 9 9:23PM",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
