import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Official Merchandise & Pro Gear — Drop 01 Coming Soon',
  description:
    'Official KYRO ESPORTS merchandise: 2026 Pro Player Jersey with free custom IGN, heavyweight oversized hoodies, tournament deskmats, and team streetwear. Drop 01 coming soon.',
  keywords: [
    'KYRO Esports Merch',
    'Buy Esports Jersey India',
    'BGMI Jersey with Custom Name',
    'Custom Esports Jersey India',
    'KYRO Official Store',
    'Gaming Hoodie India',
    'Esports Gaming Deskmat',
    'Gaming Compression Sleeve India',
    'KYRO Clothing',
    'Indian Esports Merchandise',
    'Kyro Forever Merch',
    'Jaipur Esports Gear',
  ],
  alternates: {
    canonical: '/shop',
  },
  openGraph: {
    title: 'KYRO ESPORTS Official Store — Drop 01 Coming Soon',
    description:
      'Wear what the pros wear. Official KYRO Esports tournament jerseys, oversized heavyweight hoodies, and precision gaming gear.',
    url: 'https://kyroesports.space/shop',
    images: ['/images/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KYRO ESPORTS Official Store — Merchandise & Pro Gear',
    description:
      'Official KYRO Esports tournament jerseys, hoodies, and gaming gear. Ships pan-India.',
    images: ['/images/og-image.png'],
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
