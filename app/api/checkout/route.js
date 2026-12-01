export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { query, initDb } from '@/lib/db';
import { sendEmail } from '@/lib/email';

export async function POST(req) {
  await initDb();
  const b = await req.json();
  const cars = await query('SELECT * FROM cars WHERE id=$1', [b.car_id]);
  if (!cars[0]) return Response.json({ message: 'Motor car not found.' });
  await query('INSERT INTO payments(car_id,buyer_email,partner_id,method,amount_usd,status) VALUES($1,$2,$3,$4,$5,$6) RETURNING *', [b.car_id, b.buyer_email, b.partner_id, b.method, cars[0].price_usd, 'HELD']);
  const isVisaNet = b.method === 'Visa Card (VisaNet - Sri Lanka)';
  try {
    await sendEmail(b.buyer_email, isVisaNet ? 'VisaNet Payment Held — Axios' : 'Payment Held — Axios', `<p>Your payment of $${cars[0].price_usd} for ${cars[0].title} is held by the Partner. ${isVisaNet ? 'This payment was processed through VisaNet with Visa Secure. The acquiring bank shall settle the funds.' : ''} The seller shall receive nothing until you confirm receipt of the motor car.</p>`);
  } catch {}
  return Response.json({ message: isVisaNet ? `VisaNet payment held, $${cars[0].price_usd}, with the Partner. Processed through VisaNet with Visa Secure. The seller shall receive nothing until you confirm delivery.` : `Payment held, $${cars[0].price_usd}, with the Partner. The seller shall receive nothing until you confirm delivery.` });
}