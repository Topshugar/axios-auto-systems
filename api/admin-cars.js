import { db } from '../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  // Admin can ONLY view. Verification is automatic. No approve/reject endpoint exists.
  try {
    const { rows } = await db.query(`SELECT id,title,vin,price,verification_score,status,audit_log,created_at FROM cars ORDER BY created_at DESC`);
    return res.json(rows);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Database error' });
  }
}