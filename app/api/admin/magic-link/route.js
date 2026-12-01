export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import jwt from 'jsonwebtoken';
import { sendEmail } from '@/lib/email';

export async function POST(req) {
  const { email } = await req.json();
  if (email !== 'Topshugar@outlook.com') return Response.json({ message: 'Only the Office email address is permitted.' });
  const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET || 'axios-secret', { expiresIn: '15m' });
  const link = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/admin?token=${token}`;
  try {
    await sendEmail(email, 'Axios Office Secure Link', `<p>Please follow this link to enter the Office. It shall remain valid for fifteen minutes: <a href="${link}">${link}</a></p><p>Token: ${token}</p>`);
  } catch {}
  return Response.json({ message: 'Secure link sent to Topshugar@outlook.com. Please look in your inbox.' });
}