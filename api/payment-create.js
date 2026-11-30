import Stripe from 'stripe';
import { db } from '../lib/db.js';
import { sendEmail, emails } from '../lib/email.js';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { car_id, buyer_email, amount } = req.body; // amount in USD, e.g. 12500 = $12,500

  try {
    // manual capture = HOLD, not instant payout
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(Number(amount) * 100), // USD -> cents
      currency: 'usd', // USD ONLY for Stripe / Checkout.com / Adyen / PayPal Pro
      capture_method: 'manual', // HOLD
      metadata: { car_id: String(car_id), buyer_email }
    });

    await db.query(
      `INSERT INTO payments(car_id, buyer_email, gateway_payment_id, amount, status) VALUES($1,$2,$3,$4,'held')`,
      [car_id, buyer_email, intent.id, amount]
    );

    const { rows } = await db.query(`SELECT title FROM cars WHERE id=$1`, [car_id]);
    await sendEmail(buyer_email, 'Payment Held', emails.paymentHeld(rows[0]?.title || 'Car', amount));
    return res.json({ client_secret: intent.client_secret, payment_id: intent.id, currency: 'usd' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Payment failed' });
  }
}