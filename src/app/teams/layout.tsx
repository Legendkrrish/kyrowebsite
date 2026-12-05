import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Competitive Lineups — KYRO BGMI & KYRO Free Fire Rosters',
  description:
    'Meet the competitive athletes of KYRO ESPORTS: KYRO BGMI and KYRO FREE FIRE championship rosters competing across Battlegrounds Mobile India and Free Fire MAX circuits.',
  alternates: {
    canonical: '/teams',
  },
  openGraph: {
    title: 'KYRO ESPORTS Competitive Rosters — KYRO BGMI & KYRO Free Fire',
    description:
      'Meet the competitive athletes of KYRO ESPORTS: KYRO BGMI and KYRO FREE FIRE championship rosters competing across Battlegrounds Mobile India and Free Fire MAX circuits.',
    url: 'https://kyroesports.space/teams',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KYRO ESPORTS Competitive Rosters',
    description:
      'Competitive rosters in BGMI and Free Fire MAX circuits. Disciplined tactics and mechanical excellence.',
    images: ['/images/og-image.png'],
  },
};

export default function TeamsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
