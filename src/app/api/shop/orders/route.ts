import { NextRequest, NextResponse } from 'next/server';
import {
  getShopOrders,
  saveShopOrder,
  updateShopOrderStatus,
  deleteShopOrder,
} from '@/lib/storage';

export async function GET() {
  try {
    const orders = await getShopOrders();
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Failed to get shop orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.itemName || !body.customerName || !body.phone) {
      return NextResponse.json(
        { error: 'Missing required order fields (itemName, customerName, phone)' },
        { status: 400 }
      );
    }
    const newOrder = await saveShopOrder({
      orderId: body.orderId || `ORD-${Date.now().toString().slice(-6)}`,
      itemId: body.itemId || 'custom-item',
      itemName: body.itemName,
      size: body.size || 'L',
      quantity: body.quantity || 1,
      customIgn: body.customIgn || '',
      customerName: body.customerName,
      phone: body.phone,
      address: body.address || '',
      city: body.city || '',
      pincode: body.pincode || '',
      totalAmount: body.totalAmount || 0,
      status: body.status || 'PENDING',
      paymentId: body.paymentId || '',
    });
    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('Failed to create shop order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json({ error: 'Order ID and status are required' }, { status: 400 });
    }
    const success = await updateShopOrderStatus(id, status);
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Failed to update shop order status:', error);
    return NextResponse.json({ error: 'Failed to update order status' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    let id: string | null = null;
    try {
      const body = await req.json();
      id = body?.id;
    } catch {
      // Body empty
    }

    if (!id) {
      const { searchParams } = new URL(req.url);
      id = searchParams.get('id');
    }

    if (!id) {
      return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
    }

    const success = await deleteShopOrder(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Failed to delete shop order:', error);
    return NextResponse.json({ error: 'Failed to delete order' }, { status: 500 });
  }
}
