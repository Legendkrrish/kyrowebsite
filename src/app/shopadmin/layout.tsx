import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KYRO APPAREL LAB — E-Commerce & Merch Admin',
  description: 'Stealth administrative console for KYRO official merchandise, catalog inventory, customer orders, and store drop settings.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ShopAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
