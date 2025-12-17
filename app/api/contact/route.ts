import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, company, email, timestamp } = body ?? {};
    if (!name || !company) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }
    await resend.emails.send({
      from: 'portfolio@resend.dev',
      to: 'rakshiths2001official@gmail.com',
      subject: 'New Portfolio Visitor',
      text: `Name: ${name}
Company: ${company}
Email: ${email ?? 'N/A'}
Timestamp: ${timestamp}`
    });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message ?? 'Unknown error' }, { status: 500 });
  }
}
