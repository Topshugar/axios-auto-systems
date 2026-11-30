import { db } from '../../lib/db.js';
import { runAutoVerification } from '../../lib/verification.js';
import { sendEmail, emails } from '../../lib/email.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    // Only 100% verified cars go live
    const { rows } = await db.query(`SELECT * FROM cars WHERE status='live' ORDER BY created_at DESC`);
    return res.json(rows);
  }
  if (req.method === 'POST') {
    const { seller, car, files } = req.body;
    const v = runAutoVerification({ seller, car, files });
    const status = v.passed ? 'live' : 'rejected';
    const { rows } = await db.query(
      `INSERT INTO cars(seller_id,title,brand,price,vin,condition,year,location,description,photos,video_url,documents,verification_score,status,audit_log) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
      [seller.id, car.title, car.brand, car.price, car.vin, car.condition, car.year, car.location, car.description, JSON.stringify(files.photos||[]), files.video, JSON.stringify(files.documents||[]), v.score, status, JSON.stringify([v.audit])]
    );
    await sendEmail(seller.email, v.passed ? 'Car Approved' : 'Car Rejected', v.passed ? emails.carApproved(car.title) : emails.carRejected(car.title, v.failed));
    return res.status(201).json(rows[0]);
  }
  res.status(405).end();
}