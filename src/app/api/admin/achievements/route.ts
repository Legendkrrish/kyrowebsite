import { NextRequest, NextResponse } from 'next/server';
import {
  getAchievements,
  saveAchievement,
  updateAchievement,
  deleteAchievement,
} from '@/lib/storage';

export async function GET() {
  try {
    const data = await getAchievements();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch achievements' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title || !body.tournament) {
      return NextResponse.json(
        { error: 'Title and Tournament name are required' },
        { status: 400 }
      );
    }
    const newAch = await saveAchievement(body);
    return NextResponse.json(newAch);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create achievement' }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Achievement ID is required' }, { status: 400 });
    }
    const updated = await updateAchievement(id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Achievement not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update achievement' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    let id: string | null = null;
    try {
      const body = await request.json();
      id = body?.id;
    } catch {
      // ignore
    }

    if (!id) {
      const { searchParams } = new URL(request.url);
      id = searchParams.get('id');
    }

    if (!id) {
      return NextResponse.json({ error: 'Achievement ID is required' }, { status: 400 });
    }

    await deleteAchievement(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete achievement' }, { status: 400 });
  }
}
