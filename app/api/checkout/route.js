import { query, initDb } from '@/lib/db';
import { sendEmail } from '@/lib/email';
export async function POST(req) {
  await initDb();
  const b = await req.json();
  const cars = await query('SELECT * FROM cars WHERE id=$1', [b.car_id]);
  if (!cars[0]) return Response.json({ message: 'Car not found' });
  const rows = await query('INSERT INTO payments(car_id,buyer_email,partner_id,method,amount_usd,status) VALUES($1,$2,$3,$4,$5,$6) RETURNING *', [b.car_id, b.buyer_email, b.partner_id, b.method, cars[0].price_usd, 'HELD']);
  // Real charge happens via Partner gateway using Vercel Secret Key added by Admin. This record = HOLD.
  try { await sendEmail(b.buyer_email, 'Payment Held - Axios', `<p>Your $${cars[0].price_usd} payment for ${cars[0].title} is HELD by Partner. Seller gets nothing until you click Car Received.</p>`); } catch {}
  return Response.json({ message: `Payment HELD $${cars[0].price_usd} with Partner. Seller gets nothing until you confirm delivery.` });
}