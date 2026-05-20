import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import dynamic from 'next/dynamic';
import './globals.css';

import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Navigation from '@/components/layout/Navigation';
import CustomCursor from '@/components/layout/CustomCursor';
import ProgressBar from '@/components/layout/ProgressBar';

// Dynamically import the 3D world canvas (no SSR — requires WebGL)
const WorldCanvas = dynamic(() => import('@/components/3d/WorldCanvas'), {
  ssr: false,
  loading: () => null,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Webediah — Digital Universe',
  description:
    'Complete technology solutions powered by innovation, cloud infrastructure, and advanced development.',
  keywords: ['web development', 'cloud hosting', 'mobile apps', 'digital marketing', 'technology'],
  openGraph: {
    title: 'Webediah — Digital Universe',
    description: 'Where all your business dreams come true.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-bg text-off-white font-sans overflow-x-hidden cursor-none">
        {/* Fixed 3D world canvas — always behind all content */}
        <WorldCanvas />

        <SmoothScrollProvider>
          {/* Fixed UI chrome */}
          <ProgressBar />
          <CustomCursor />
          <Navigation />

          {/* Page content */}
          <main className="relative z-10">{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
