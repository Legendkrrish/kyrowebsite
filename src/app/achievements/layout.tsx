import { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Achievements & Honors — KYRO ESPORTS | Official Record',
  description:
    'Official competitive tournament placements, trophies, and championship milestones of KYRO ESPORTS. KYRO FOREVER.',
  alternates: {
    canonical: '/achievements',
  },
  openGraph: {
    title: 'Achievements & Honors — KYRO ESPORTS',
    description:
      'Official competitive tournament placements, trophies, and championship milestones of KYRO ESPORTS.',
    url: `${SITE_URL}/achievements`,
    siteName: 'KYRO ESPORTS',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KYRO ESPORTS Achievements',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Achievements & Honors — KYRO ESPORTS',
    description:
      'Official competitive tournament placements, trophies, and championship milestones of KYRO ESPORTS.',
    images: ['/images/og-image.png'],
  },
};

export default function AchievementsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
