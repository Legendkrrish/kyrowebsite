import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KYRO Studios & Creator Ecosystem',
  description:
    'Explore the KYRO Creator Collective: 25+ exclusive gaming creators and streamers reaching over 150 million monthly impressions across YouTube, Twitch, and Instagram.',
  alternates: {
    canonical: '/content',
  },
  openGraph: {
    title: 'KYRO Studios & Creator Ecosystem — 150M+ Impressions',
    description:
      'Explore the KYRO Creator Collective: 25+ exclusive gaming creators and streamers reaching over 150 million monthly impressions.',
    url: 'https://kyroesports.space/content',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KYRO Studios & Creator Ecosystem',
    description: 'High-production original films, creator SMPs, and gaming culture. KYRO FOREVER.',
    images: ['/images/og-image.png'],
  },
};

export default function ContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
