import type { Metadata } from 'next';
import { Playfair_Display, Lora } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'My Recipe Journal',
  description: 'A cosy collection of tried and tested recipes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${lora.variable}`}>
      <body
        className="min-h-screen antialiased"
        style={{ backgroundColor: '#fffdf5', color: '#3d2b1a', fontFamily: 'var(--font-lora), Georgia, serif' }}
      >
        {children}
      </body>
    </html>
  );
}
