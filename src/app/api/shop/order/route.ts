import { NextResponse } from 'next/server';
import { saveShopOrder } from '@/lib/storage';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { itemId, itemName, size, quantity, customIgn, customerName, phone, address, city, pincode, totalAmount } = data;

    if (!itemName || !customerName || !phone) {
      return NextResponse.json(
        { error: 'Missing required order details (product, name, phone).' },
        { status: 400 }
      );
    }

    const orderId = `KYRO-ORD-${Date.now().toString(36).toUpperCase()}`;

    // Persist to local JSON / Supabase store
    const savedOrder = await saveShopOrder({
      orderId,
      itemId: itemId || 'merch-item',
      itemName,
      size: size || 'STANDARD',
      quantity: quantity || 1,
      customIgn: customIgn || '',
      customerName,
      phone,
      address: address || '',
      city: city || '',
      pincode: pincode || '',
      totalAmount: totalAmount || 0,
      status: 'PENDING',
    });

    console.log('[SHOP ORDER SAVED]', savedOrder);

    return NextResponse.json({
      success: true,
      message: 'Order received successfully. KYRO management will contact you on WhatsApp to confirm dispatch.',
      orderId,
    });
  } catch (error) {
    console.error('Shop Order Error:', error);
    return NextResponse.json(
      { error: 'Failed to process merchandise order.' },
      { status: 500 }
    );
  }
}
