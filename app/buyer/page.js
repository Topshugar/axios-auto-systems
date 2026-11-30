'use client';
import { useEffect, useState } from 'react';
export default function Buyer() {
  const [cars, setCars] = useState([]);
  useEffect(() => { fetch('/api/cars').then(r => r.json()).then(d => setCars(d.cars || [])); }, []);
  return (<div className="container"><h1>Verified Cars</h1><p>Only 100/100 cars are shown here.</p><div className="grid">{cars.map(c => (<div key={c.id} className="card"><h3>{c.title}</h3><p>VIN: {c.vin}</p><p>Price: ${c.price_usd} USD</p><p>{c.location} • Score: {c.score}/100 <span className="gold">✓ Verified</span></p><a href={`/car/${c.id}`}><button>View Car</button></a></div>))}</div>{cars.length===0 && <p>No verified cars yet. Be the first seller.</p>}</div>);
}