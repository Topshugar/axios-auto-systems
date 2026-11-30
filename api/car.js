import { db } from '../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const id = req.query.id;
  if (!id || isNaN(Number(id))) return res.status(400).json({ error: 'Invalid car id' });

  try {
    const { rows } = await db.query(`SELECT * FROM cars WHERE id = $1`, [Number(id)]);
    if (!rows.length) return res.status(404).json({ error: 'Car not found' });

    const car = rows[0];
    if (car.status !== 'live') {
      return res.status(403).json({ error: 'This car is not live. It did not score 100%.' });
    }

    // Hide raw documents from public
    return res.json({
      id: car.id,
      title: car.title,
      brand: car.brand,
      price: Number(car.price), // USD
      vin: car.vin,
      condition: car.condition,
      year: car.year,
      location: car.location,
      description: car.description,
      photos: car.photos || [],
      video_url: car.video_url || '',
      verification_score: car.verification_score,
      status: car.status,
      created_at: car.created_at
    });
  } catch (err) {
    console.error('[api/car]', err);
    return res.status(500).json({ error: 'Database error' });
  }
}