import { NextRequest, NextResponse } from 'next/server';
import { getSettings, updateSettings } from '@/lib/storage';

export async function GET() {
  try {
    const data = await getSettings();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const newSettings = await updateSettings(body);
    return NextResponse.json(newSettings);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 400 });
  }
}
