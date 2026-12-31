import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const spaceGrotesk = localFont({
  src: './fonts/space-grotesk.woff2',
  weight: '400 700',
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Worship Room — A time to worship together.',
  description:
    'Worship Room is a family of young believers who gather to intimately experience God in worship, the word and prayers. 2027 tour in Port Harcourt, Owerri, and Lagos.',
  openGraph: {
    title: 'Worship Room — A time to worship together.',
    description:
      'Worship Room is a family of young believers who gather to intimately experience God in worship, the word and prayers.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Worship Room — A time to worship together.',
    description:
      'Worship Room is a family of young believers who gather to intimately experience God in worship, the word and prayers.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body
        className="bg-white text-[#1B100B] antialiased selection:bg-[#FF9A00]/30 selection:text-[#1B100B]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
