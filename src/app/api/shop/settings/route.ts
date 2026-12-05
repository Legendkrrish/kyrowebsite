import { NextRequest, NextResponse } from 'next/server';
import { getShopSettings, updateShopSettings } from '@/lib/storage';

export async function GET() {
  try {
    const settings = await getShopSettings();
    return NextResponse.json(settings);
  } catch (error) {
    console.error('Failed to get shop settings:', error);
    return NextResponse.json({ error: 'Failed to fetch shop settings' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const success = await updateShopSettings(body);
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Failed to update shop settings:', error);
    return NextResponse.json({ error: 'Failed to update shop settings' }, { status: 500 });
  }
}
