import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const jpgBuffer = await sharp(buffer).jpeg().toBuffer();

    return new NextResponse(jpgBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/jpeg',
        'Content-Disposition': `attachment; filename="converted.jpg"`,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An error occurred during conversion' }, { status: 500 });
  }
}
