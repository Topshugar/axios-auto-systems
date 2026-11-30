import jwt from 'jsonwebtoken';
import { sendEmail } from '@/lib/email';
export async function POST(req) {
  const { email } = await req.json();
  if (email !== 'Topshugar@outlook.com') return Response.json({ message: 'Only Admin email allowed.' });
  const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET || 'axios-secret', { expiresIn: '15m' });
  const link = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/admin?token=${token}`;
  try { await sendEmail(email, 'Axios Admin Magic Link', `<p>Click to login (15 mins, one use): <a href="${link}">${link}</a></p><p>Token for testing: ${token}</p>`); } catch {}
  return Response.json({ message: 'Magic Link sent to Topshugar@outlook.com. Check inbox. Token also in email for testing.' });
}