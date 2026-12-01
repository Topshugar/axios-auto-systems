export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import jwt from 'jsonwebtoken';
import { query, initDb } from '@/lib/db';

export async function GET(req) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'axios-secret');
    if (decoded.email !== 'Topshugar@outlook.com') return Response.json({ message: 'Not authorised.' }, { status: 403 });
  } catch {
    return Response.json({ message: 'Invalid or expired secure link.' }, { status: 401 });
  }
  await initDb();
  const partners = await query('SELECT * FROM partners ORDER BY created_at DESC');
  const sellers = await query('SELECT * FROM sellers ORDER BY created_at DESC');
  const cars = await query('SELECT * FROM cars ORDER BY created_at DESC');
  const payments = await query('SELECT * FROM payments ORDER BY created_at DESC');
  return Response.json({ partners, sellers, cars, payments });
}