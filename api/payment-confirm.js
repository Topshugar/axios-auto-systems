import Stripe from 'stripe';
import { db } from '../lib/db.js';
import { sendEmail, emails } from '../lib/email.js';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { payment_id, buyer_email } = req.body;

  try {
    // Buyer clicked "Car Received" - only then release
    await stripe.paymentIntents.capture(payment_id);
    await db.query(`UPDATE payments SET status='released' WHERE gateway_payment_id=$1`, [payment_id]);

    const { rows } = await db.query(`SELECT c.title, p.amount FROM payments p JOIN cars c ON c.id=p.car_id WHERE p.gateway_payment_id=$1`, [payment_id]);
    await sendEmail(buyer_email, 'Delivery Confirmed', emails.deliveryConfirmed(rows[0]?.title || 'Car', rows[0]?.amount || 0));
    return res.json({ ok: true, message: 'Money released to seller' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Failed to release payment' });
  }
}