import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KYRO APEX HQ — Operations Control Center',
  description: 'Internal executive and operations management portal for KYRO ESPORTS.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function HqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
