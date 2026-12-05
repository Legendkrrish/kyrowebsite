import { NextResponse } from 'next/server';
import { getTransmissions, updateTransmissionStatus, deleteTransmission } from '@/lib/storage';

export async function GET() {
  try {
    const transmissions = await getTransmissions();
    return NextResponse.json({ transmissions });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch transmissions.' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status.' }, { status: 400 });
    }

    const success = await updateTransmissionStatus(id, status);
    if (!success) {
      return NextResponse.json({ error: 'Transmission not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Status updated.' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update transmission.' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing id.' }, { status: 400 });
    }

    const success = await deleteTransmission(id);
    if (!success) {
      return NextResponse.json({ error: 'Transmission not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Transmission deleted.' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete transmission.' }, { status: 500 });
  }
}
