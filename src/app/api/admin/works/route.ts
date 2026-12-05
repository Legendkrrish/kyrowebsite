import { NextRequest, NextResponse } from 'next/server';
import { getWorks, saveWork, updateWork, deleteWork } from '@/lib/storage';

export async function GET() {
  try {
    const data = await getWorks();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch works' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newWork = await saveWork(body);
    return NextResponse.json(newWork);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create work' }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Work ID is required' }, { status: 400 });
    }
    const success = await updateWork(id, updates);
    if (!success) {
      return NextResponse.json({ error: 'Work not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update work' }, { status: 400 });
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
      return NextResponse.json({ error: 'Work ID is required' }, { status: 400 });
    }

    const success = await deleteWork(id);
    return NextResponse.json({ success });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete work' }, { status: 400 });
  }
}
