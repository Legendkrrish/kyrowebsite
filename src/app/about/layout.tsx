import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About KYRO ESPORTS — India's Rising Esports Organization | Jaipur, Rajasthan",
  description:
    "Learn about KYRO ESPORTS, India's rising competitive gaming organization based in Jaipur, Rajasthan. Founded by Krrish Saini alongside Co-Founder Harsh Vardhan Saini. Discover our aim, national championship goals, and BGMI & Free Fire rosters.",
  keywords: [
    'About Kyro Esports',
    "India's rising esports organization",
    'Rajasthan esports organization',
    'Jaipur esports team',
    'Krrish Saini Kyro',
    'Harsh Vardhan Saini Kyro',
    'Kyro Esports owner',
    'Kyro Esports co-founder',
    'BGMI competitive team Rajasthan',
    'Free Fire team Jaipur',
    'Kyro aim and goal',
    'Indian esports clan',
    'Kyro Forever',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: "About KYRO ESPORTS — India's Rising Esports Organization | Jaipur, Rajasthan",
    description:
      "Learn about KYRO ESPORTS, India's rising competitive gaming organization based in Jaipur, Rajasthan. Founded by Krrish Saini. Aiming for national championship glory in BGMI & Free Fire.",
    url: 'https://kyroesports.space/about',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "About KYRO ESPORTS — India's Rising Esports Organization",
    description:
      "India's rising esports organization founded in Jaipur, Rajasthan by Krrish Saini. Built to compete. Driven to win.",
    images: ['/images/og-image.png'],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
