import { NextRequest, NextResponse } from 'next/server';
import { getPlayers, savePlayer, updatePlayer, deletePlayer } from '@/lib/storage';

export async function GET() {
  try {
    const data = await getPlayers();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch players' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newPlayer = await savePlayer(body);
    return NextResponse.json(newPlayer);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create player' }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Player ID is required' }, { status: 400 });
    }
    const success = await updatePlayer(id, updates);
    if (!success) {
      return NextResponse.json({ error: 'Player not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update player' }, { status: 400 });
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
      return NextResponse.json({ error: 'Player ID is required' }, { status: 400 });
    }

    const success = await deletePlayer(id);
    return NextResponse.json({ success });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete player' }, { status: 400 });
  }
}
