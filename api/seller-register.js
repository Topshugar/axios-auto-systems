import { db } from '../lib/db.js';
import { sendEmail, emails } from '../lib/email.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { full_name, email, phone, bank_name, bank_account_name } = req.body;
  if (!full_name || !email) return res.status(400).json({ error: 'Name and email required' });

  try {
    const { rows } = await db.query(
      `INSERT INTO sellers(full_name, email, phone, bank_name, bank_account_name) VALUES($1,$2,$3,$4,$5) ON CONFLICT (email) DO UPDATE SET full_name=EXCLUDED.full_name, phone=EXCLUDED.phone RETURNING *`,
      [full_name, email, phone, bank_name, bank_account_name]
    );
    await sendEmail(email, 'Welcome to Axios Auto Systems', emails.sellerRegistered(full_name));
    return res.status(201).json(rows[0]);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Failed to register seller' });
  }
}