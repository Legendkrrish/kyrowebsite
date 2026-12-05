import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Motion Archive & Production Showcase',
  description:
    'Cinematic trailers, tournament documentaries, and brand campaigns produced by KYRO Studios for global gaming brands and hardware partners.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'KYRO Studios Motion Archive & Commercial Showcase',
    description:
      'Cinematic trailers, tournament documentaries, and brand campaigns produced by KYRO Studios.',
    url: 'https://kyroesports.space/work',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KYRO Studios Motion Archive',
    description: 'Cinematic visual engineering, motion design, and tournament archives.',
    images: ['/images/og-image.png'],
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
