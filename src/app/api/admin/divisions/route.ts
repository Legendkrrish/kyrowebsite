import { NextRequest, NextResponse } from 'next/server';
import { getDivisions, updateDivision } from '@/lib/storage';

export async function GET() {
  try {
    const data = await getDivisions();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch divisions' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Division ID is required' }, { status: 400 });
    }
    const success = await updateDivision(id, updates);
    if (!success) {
      return NextResponse.json({ error: 'Division not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update division' }, { status: 400 });
  }
}
