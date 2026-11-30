import { db } from '../../lib/db.js';
export default async function handler(req, res) {
  // Admin can ONLY view. Verification is automatic. No approve/reject endpoint exists.
  const { rows } = await db.query(`SELECT id,title,vin,verification_score,status,audit_log,created_at FROM cars ORDER BY created_at DESC`);
  res.json(rows);
}