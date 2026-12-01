export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { query, initDb } from '@/lib/db';

export async function GET(req) {
  await initDb();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (id) {
    const rows = await query('SELECT * FROM cars WHERE id=$1', [id]);
    return Response.json({ car: rows[0] });
  }
  const rows = await query('SELECT * FROM cars WHERE status=$1 ORDER BY created_at DESC', ['LIVE']);
  return Response.json({ cars: rows });
}