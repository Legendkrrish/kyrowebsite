import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { saveShopOrder, getSettings } from '@/lib/storage';

// Razorpay payment verification
export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    itemId,
    itemName,
    size,
    ign,
    customerName,
    phone,
    totalAmount,
  } = body;

  const settings = await getSettings();
  const keySecret = process.env.RAZORPAY_KEY_SECRET || settings.razorpayKeySecret;
  if (!keySecret || keySecret.includes('XXXX') || keySecret.includes('YOUR_KEY')) {
    return NextResponse.json({ error: 'Razorpay not configured' }, { status: 500 });
  }

  // Verify HMAC-SHA256 signature
  const expectedSig = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSig !== razorpay_signature) {
    return NextResponse.json({ error: 'Signature mismatch — payment invalid' }, { status: 400 });
  }

  // Persist confirmed paid order to store
  const savedOrder = await saveShopOrder({
    orderId: razorpay_order_id,
    itemId: itemId || 'merch-item',
    itemName: itemName || 'Official Merch',
    size: size || 'STANDARD',
    quantity: 1,
    customIgn: ign || '',
    customerName: customerName || 'Valued Fan',
    phone: phone || '',
    totalAmount: totalAmount || 0,
    status: 'CONFIRMED',
    paymentId: razorpay_payment_id,
  });

  console.log('[ORDER CONFIRMED & SAVED]', savedOrder);

  return NextResponse.json({ success: true, paymentId: razorpay_payment_id, orderId: razorpay_order_id });
}
