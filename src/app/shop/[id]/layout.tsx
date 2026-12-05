import type { Metadata } from 'next';
import { MERCH_ITEMS } from '@/data/merch';
import { getShopProducts } from '@/lib/storage';
import { SITE_URL } from '@/lib/siteConfig';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const products = await getShopProducts().catch(() => MERCH_ITEMS);
  const item =
    products.find((m) => m.id === id) || MERCH_ITEMS.find((m) => m.id === id);
  if (!item) return { title: 'Product Not Found | KYRO ESPORTS' };

  return {
    title: `${item.name} | KYRO ESPORTS Official Merch`,
    description: item.description,
    keywords: [
      'KYRO Esports merch',
      'buy esports jersey India',
      item.name,
      item.category.toLowerCase(),
      'KYRO official store',
      'esports merchandise India',
      'gaming apparel Rajasthan',
    ],
    alternates: {
      canonical: `/shop/${item.id}`,
    },
    openGraph: {
      title: `${item.name} — KYRO ESPORTS`,
      description: item.description,
      url: `${SITE_URL}/shop/${item.id}`,
      images: ['/images/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${item.name} — KYRO ESPORTS`,
      description: item.description,
      images: ['/images/og-image.png'],
    },
  };
}

export async function generateStaticParams() {
  const products = await getShopProducts().catch(() => MERCH_ITEMS);
  const seen = new Set<string>();
  return [...products, ...MERCH_ITEMS]
    .filter((item) => {
      if (!item?.id || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    })
    .map((item) => ({ id: item.id }));
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
