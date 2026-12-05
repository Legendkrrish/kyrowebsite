import { NextResponse } from 'next/server';
import { saveTransmission } from '@/lib/storage';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const { name, email, category, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required parameters (name, email, message).' },
        { status: 400 }
      );
    }

    const savedTrans = await saveTransmission({
      name,
      email,
      category: category || 'SPONSORSHIP',
      message,
    });

    return NextResponse.json({
      success: true,
      message: 'Message received successfully.',
      transmission: savedTrans,
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Failed to send message.' },
      { status: 500 }
    );
  }
}
