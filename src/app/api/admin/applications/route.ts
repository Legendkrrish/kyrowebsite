import { NextResponse } from 'next/server';
import { getApplications, updateApplicationStatus, deleteApplication } from '@/lib/storage';

export async function GET() {
  try {
    const apps = await getApplications();
    return NextResponse.json({ applications: apps });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch applications.' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status.' }, { status: 400 });
    }

    const success = await updateApplicationStatus(id, status);
    if (!success) {
      return NextResponse.json({ error: 'Application not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Status updated.' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update application.' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing id.' }, { status: 400 });
    }

    const success = await deleteApplication(id);
    if (!success) {
      return NextResponse.json({ error: 'Application not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Application deleted.' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete application.' }, { status: 500 });
  }
}
