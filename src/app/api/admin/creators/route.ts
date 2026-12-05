import { NextRequest, NextResponse } from 'next/server';
import { getCreators, saveCreator, updateCreator, deleteCreator } from '@/lib/storage';

export async function GET() {
  try {
    const data = await getCreators();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch creators' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newCreator = await saveCreator(body);
    return NextResponse.json(newCreator);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create creator' }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Creator ID is required' }, { status: 400 });
    }
    const success = await updateCreator(id, updates);
    if (!success) {
      return NextResponse.json({ error: 'Creator not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update creator' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    let id: string | null = null;
    try {
      const body = await request.json();
      id = body?.id;
    } catch {
      // Body may be empty if passed in searchParams
    }

    if (!id) {
      const { searchParams } = new URL(request.url);
      id = searchParams.get('id');
    }

    if (!id) {
      return NextResponse.json({ error: 'Creator ID is required' }, { status: 400 });
    }

    const success = await deleteCreator(id);
    return NextResponse.json({ success });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete creator' }, { status: 400 });
  }
}
