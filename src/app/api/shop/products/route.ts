import { NextRequest, NextResponse } from 'next/server';
import {
  getShopProducts,
  saveShopProduct,
  updateShopProduct,
  deleteShopProduct,
} from '@/lib/storage';

export async function GET() {
  try {
    const products = await getShopProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Failed to get shop products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.price) {
      return NextResponse.json(
        { error: 'Product name and price are required' },
        { status: 400 }
      );
    }
    const newProduct = await saveShopProduct(body);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error('Failed to create shop product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    const success = await updateShopProduct(id, updates);
    if (!success) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to update shop product:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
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
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const success = await deleteShopProduct(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Failed to delete shop product:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
