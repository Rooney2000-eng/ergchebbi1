import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Playfair_Display, Cairo } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-arabic' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ergchebbiluxury.com'),
  title: 'Erg Chebbi Luxury',
  description: 'Luxury camel rides, desert camps, quad biking, and private Sahara experiences in Merzouga.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${cairo.variable} bg-neutral-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
