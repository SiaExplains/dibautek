import { NextRequest, NextResponse } from 'next/server';
import { resend } from '@/lib/resend';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email } = body;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  try {
    // Add to Resend audience (double opt-in via welcome email)
    await resend.emails.send({
      from: 'BauTEK <newsletter@bautek.de>',
      to: [email],
      subject: 'Confirm your BauTEK newsletter subscription',
      text: 'Thank you for subscribing to the BauTEK newsletter. Please confirm your subscription by clicking the link below.\n\n[CONFIRMATION LINK PLACEHOLDER]\n\nIf you did not request this, please ignore this email.',
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
