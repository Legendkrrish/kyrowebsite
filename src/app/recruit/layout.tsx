import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Recruitment Portal — Join The Pack',
  description:
    'Official athlete and creator scouting portal for KYRO ESPORTS. Apply for competitive BGMI and Free Fire roster tryouts, coaching roles, and creator positions.',
  alternates: {
    canonical: '/recruit',
  },
  openGraph: {
    title: 'KYRO ESPORTS Recruitment Portal — Join The Pack',
    description:
      'Official athlete and creator scouting portal for KYRO ESPORTS. Apply for competitive BGMI and Free Fire roster tryouts.',
    url: 'https://kyroesports.space/recruit',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KYRO ESPORTS Recruitment Portal',
    description: 'Scouting the next generation of competitors. Apply now to join the pack.',
    images: ['/images/og-image.png'],
  },
};

export default function RecruitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
