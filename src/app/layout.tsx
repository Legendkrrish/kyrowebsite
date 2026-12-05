import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { AudioProvider } from '@/components/common/AudioEngine';
import { AmbientSpotlight } from '@/components/common/AmbientSpotlight';
import { SmoothScrollProvider } from '@/components/common/SmoothScrollProvider';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { PageTransition } from '@/components/common/PageTransition';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/siteConfig';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: '#E5B842',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KYRO ESPORTS — India's Rising Esports Organization | Jaipur, Rajasthan",
    template: '%s | KYRO ESPORTS',
  },
  description:
    "KYRO ESPORTS is India's rising competitive esports organization and gaming community based in Jaipur, Rajasthan. Competing in BGMI and Free Fire MAX with boys and girls pro rosters, talent scouting, and official team merchandise. KYRO FOREVER.",
  keywords: [
    'Kyro Esports',
    'KYRO FOREVER',
    "India's rising esports organization",
    'Rising esports organization India',
    'Rajasthan esports organization',
    'Jaipur esports team',
    'Rajasthan gaming clan',
    'Best esports team in Rajasthan',
    'Krrish Saini Kyro',
    'Kyro Esports owner',
    'Harsh Vardhan Saini',
    'Harsh Vardhan Saini Kyro',
    'Kyro Esports co-founder',
    'BGMI esports team India',
    'BGMI competitive roster',
    'Kyro BGMI',
    'Kyro Free Fire',
    'Kyro Boys BGMI',
    'Kyro Girls BGMI',
    'Free Fire MAX esports team',
    'Free Fire competitive lineup Jaipur',
    'Esports recruitment trials India',
    'BGMI player trials 2026',
    'Buy esports jersey India',
    'Custom BGMI jersey',
    'Kyro merchandise store',
    'Gaming hoodie India',
    'Indian mobile esports organization',
    'South Asia esports clan',
    'Kyro Pack',
  ],
  authors: [{ name: 'KYRO ESPORTS', url: SITE_URL }],
  creator: 'KYRO ESPORTS',
  publisher: 'KYRO ESPORTS',
  applicationName: 'KYRO ESPORTS',
  category: 'Esports & Gaming',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "KYRO ESPORTS — India's Rising Esports Organization | Jaipur, Rajasthan",
    description:
      "We don't follow the meta. We hunt it. India's rising esports organization, competitive BGMI & Free Fire MAX rosters, talent scouting trials, and official merchandise.",
    url: SITE_URL,
    siteName: 'KYRO ESPORTS',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KYRO ESPORTS — Official Predator Emblem & Organization Banner',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "KYRO ESPORTS — India's Rising Esports Organization",
    description:
      "We don't follow the meta. We hunt it. Rajasthan's premier esports organization & competitive gaming clan. KYRO FOREVER.",
    site: '@kyroesports',
    creator: '@kyroesports',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'IN-RJ',
    'geo.placename': 'Jaipur, Rajasthan, India',
    'geo.position': '26.9124;75.7873',
    'ICBM': '26.9124, 75.7873',
    'classification': 'Esports Organization, Competitive Gaming, Merchandise',
    'coverage': 'Worldwide / India',
    'distribution': 'Global',
    'rating': 'General',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <head>
        <JsonLd />
      </head>
      <body className="min-h-screen bg-[#050505] text-white antialiased selection:bg-[#E5B842] selection:text-black">
        {/* Ambient tactical texture overlay */}
        <div className="kyro-ambient-texture" aria-hidden="true" />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
        <AudioProvider>
          <SmoothScrollProvider>
            <AmbientSpotlight />
            <Navbar />
            <main className="relative w-full overflow-x-clip">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </SmoothScrollProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
