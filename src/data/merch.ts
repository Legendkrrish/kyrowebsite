export interface MerchItem {
  id: string;
  name: string;
  category: 'APPAREL' | 'GEAR' | 'ACCESSORIES';
  price: number;
  originalPrice?: number;
  tag?: string;
  description: string;
  features: string[];
  sizes?: string[];
  inStock: boolean;
  isCustomizable?: boolean; // e.g. custom IGN on back
  image?: string;
}

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: 'kyro-pro-jersey-2026',
    name: 'KYRO Official Pro Player Jersey 2026',
    category: 'APPAREL',
    price: 1499,
    originalPrice: 1999,
    tag: 'OFFICIAL ROSTER KIT',
    description:
      'The official 2026 tournament jersey worn by KYRO Boys & KYRO Girls rosters. Engineered with breathable performance micromesh, flame-amber sublimation accents, and optional custom IGN printed on the back.',
    features: [
      'Official KYRO Tournament Edition',
      'Ultra-breathable dry-fit polyester mesh',
      'Free Custom IGN printing on back',
      'Sublimation print that never fades',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    inStock: true,
    isCustomizable: true,
    image: '',
  },
  {
    id: 'kyro-oversized-hoodie',
    name: 'KYRO "KYRO FOREVER" Oversized Hoodie',
    category: 'APPAREL',
    price: 2499,
    originalPrice: 3299,
    tag: 'BESTSELLER',
    description:
      'Heavyweight 450 GSM pure French Terry cotton hoodie with a premium streetwear drop-shoulder fit. Features high-density metallic amber wolf embroidery on the chest and "KYRO FOREVER" on the hood.',
    features: [
      '450 GSM Heavyweight French Terry Cotton',
      'High-density 3D metallic embroidery',
      'Drop-shoulder relaxed streetwear fit',
      'Double-lined hood with custom aglets',
    ],
    sizes: ['M', 'L', 'XL', '2XL'],
    inStock: true,
    isCustomizable: false,
    image: '',
  },
  {
    id: 'kyro-control-deskmat',
    name: 'KYRO Apex Control XL Gaming Deskmat',
    category: 'GEAR',
    price: 1199,
    originalPrice: 1599,
    tag: 'TOURNAMENT GRADE',
    description:
      'A massive 900x400mm esports surface engineered for precision flicking and steady tracking. Features micro-weave textured cloth, anti-fray precision stitching, and a heavy textured rubber base.',
    features: [
      '900 × 400 × 4mm Tournament dimensions',
      'Micro-weave control surface for zero drag',
      'Laser-tight anti-fray stitched borders',
      'Non-slip natural rubber grip base',
    ],
    sizes: ['900 × 400 × 4mm'],
    inStock: true,
    isCustomizable: false,
    image: '',
  },
  {
    id: 'kyro-wolf-snapback',
    name: 'KYRO Wolf Crest 3D Snapback Cap',
    category: 'ACCESSORIES',
    price: 799,
    originalPrice: 999,
    tag: 'NEW DROP',
    description:
      'Classic 6-panel structured snapback crafted from premium breathable acrylic wool. Front panel features high-density 3D raised wolf embroidery, with "KYRO" engraved on the inner tape.',
    features: [
      'High-density 3D wolf crest embroidery',
      'Structured 6-panel flat brim profile',
      'Moisture-absorbing internal sweatband',
      'Adjustable snapback closure (One Size Fits All)',
    ],
    sizes: ['ONE SIZE (ADJUSTABLE)'],
    inStock: true,
    isCustomizable: false,
    image: '',
  },
  {
    id: 'kyro-compression-sleeve',
    name: 'KYRO Pro Aim Compression Gaming Sleeve',
    category: 'GEAR',
    price: 599,
    originalPrice: 799,
    tag: 'PRO ESSENTIAL',
    description:
      'Designed for competitive mobile and PC players. Eliminates friction against mousepads and mobile screens, enhances blood flow during 8-hour scrim sessions, and maintains consistent muscle temperature.',
    features: [
      'Zero-friction surface glide for steady aim',
      'Moisture-wicking, breathable spandex blend',
      'Non-slip silicone upper arm band',
      'Official KYRO flame typography print',
    ],
    sizes: ['M', 'L', 'XL'],
    inStock: true,
    isCustomizable: false,
    image: '',
  },
  {
    id: 'kyro-decal-pack',
    name: 'KYRO Holographic Vinyl Decal & Sticker Pack',
    category: 'ACCESSORIES',
    price: 299,
    originalPrice: 449,
    tag: 'FAN PACK',
    description:
      'Pack of 8 weatherproof, scratch-resistant holographic die-cut stickers. Perfect for gaming laptops, phones, iPad cases, consoles, and PC cabinets.',
    features: [
      '8 Unique metallic & holographic stickers',
      'UV-resistant & 100% waterproof vinyl',
      'Residue-free peel and stick adhesive',
      'Includes iconic KYRO Wolf Crest & Slogan',
    ],
    sizes: ['PACK OF 8 STICKERS'],
    inStock: true,
    isCustomizable: false,
    image: '',
  },
];
