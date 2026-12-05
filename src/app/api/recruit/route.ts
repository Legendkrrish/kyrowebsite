import { NextResponse } from 'next/server';
import { saveApplication } from '@/lib/storage';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const { name, email, handleOrIgn, type, divisionOrCategory, portfolioOrVod, experience } = data;

    if (!name || !email || !handleOrIgn) {
      return NextResponse.json(
        { error: 'Missing required application fields.' },
        { status: 400 }
      );
    }

    const savedApp = await saveApplication({
      name,
      email,
      handleOrIgn,
      type: type || 'PLAYER',
      divisionOrCategory: divisionOrCategory || 'BGMI',
      portfolioOrVod: portfolioOrVod || '',
      experience: experience || '',
    });

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully.',
      application: savedApp,
    });
  } catch (error) {
    console.error('Recruitment API Error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application.' },
      { status: 500 }
    );
  }
}
