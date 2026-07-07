import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Amor Eterno Floricultura',
  description: 'Mais que flores, histórias de amor. Buquês, orquídeas, cestas e presentes especiais.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
