'use client';
import { useEffect, useState } from 'react';

export default function Buyer() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch('/api/cars').then(r => r.json()).then(d => setCars(d.cars || []));
  }, []);

  return (
    <div className="container">
      <p className="eyebrow">Available Motor Cars</p>
      <h1>At Present Available</h1>
      <p>Every motor car listed here has completed full verification. If it is listed, it has been examined.</p>
      <div className="grid">
        {cars.map(c => (
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <p>Vehicle Identification Number: {c.vin}</p>
            <p>Price: ${c.price_usd} in United States dollars · {c.location}</p>
            <p className="muted">Verification complete · Reference {c.id}</p>
            <a href={`/car/${c.id}`} style={{ display: 'block', marginTop: 16 }}><button className="ghost">View Full Particulars</button></a>
          </div>
        ))}
      </div>
      {cars.length === 0 && <p style={{ marginTop: 24 }}>No motor cars are at present listed. Please return shortly.</p>}
    </div>
  );
}