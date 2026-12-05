import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transmission & Headquarters — Connect with KYRO',
  description:
    'Contact KYRO ESPORTS for commercial sponsorships, tournament invites, talent bookings, and brand collaborations. Headquartered in Jaipur, Rajasthan.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact KYRO ESPORTS — Transmission & Brand Partnerships',
    description:
      'Contact KYRO ESPORTS for commercial sponsorships, tournament invites, talent bookings, and brand collaborations.',
    url: 'https://kyroesports.space/contact',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact KYRO ESPORTS',
    description: 'Direct transmission line to KYRO Apex Headquarters in Jaipur, Rajasthan.',
    images: ['/images/og-image.png'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
