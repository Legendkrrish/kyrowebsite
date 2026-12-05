import { NextRequest, NextResponse } from 'next/server';
import { getSettings } from '@/lib/storage';

// Razorpay order creation endpoint
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { itemId, itemName, price, size, ign, customerName, phone } = body;

  const settings = await getSettings();
  const keyId = process.env.RAZORPAY_KEY_ID || settings.razorpayKeyId;
  const keySecret = process.env.RAZORPAY_KEY_SECRET || settings.razorpayKeySecret;
  const whatsappNumber = settings.orderWhatsApp || process.env.KYRO_WHATSAPP || '919876543210';

  // If Razorpay not configured — return WhatsApp fallback
  if (!keyId || !keySecret || keyId.includes('XXXX') || keyId.includes('YOUR_KEY')) {
    const msg = `Hi KYRO Team!\n\nNew Order:\n• *${itemName}*\n• Size: ${size || 'N/A'}\n• IGN: ${ign || 'N/A'}\n• Name: ${customerName}\n• Phone: ${phone}\n\nKYRO FOREVER 🔥`;
    return NextResponse.json({
      whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
    });
  }

  try {
    const Razorpay = (await import('razorpay')).default;
    const instance = new Razorpay({ key_id: keyId, key_secret: keySecret });

    const order = await instance.orders.create({
      amount: price * 100, // paise
      currency: 'INR',
      receipt: `kyro_${itemId}_${Date.now()}`,
      notes: {
        item: itemName,
        size: size || 'N/A',
        ign: ign || 'N/A',
        customer: customerName,
        phone,
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: keyId,
    });
  } catch (err) {
    console.error('[Razorpay Order]', err);
    return NextResponse.json({ error: 'Failed to create order. Try WhatsApp.' }, { status: 500 });
  }
}
