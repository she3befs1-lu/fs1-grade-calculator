import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Faculty Grade Calculator | FS1 Lebanese University',
  description: 'Official Grade Simulator and GPA Calculator for the Faculty of Sciences (FS1) at the Lebanese University.',
  keywords: ['Grade Calculator', 'FS1', 'Lebanese University', 'Faculty of Sciences', 'LuStudy', 'GPA Simulator'],
  authors: [{ name: 'Faculty of Sciences Team' }],
  icons: {
    icon: '/logo3.png',
  },
  openGraph: {
    type: 'website',
    title: 'Faculty Grade Calculator | FS1 Lebanese University',
    description: 'Official Grade Simulator for Faculty of Sciences students at the Lebanese University.',
    images: ['/logo3.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}