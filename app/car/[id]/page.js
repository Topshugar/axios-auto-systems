'use client';
import { use, useEffect, useState } from 'react';
export default function CarDetail({ params }) {
  const { id } = use(params);
  const [car, setCar] = useState(null); const [partners, setPartners] = useState([]); const [method, setMethod] = useState('Card'); const [partnerId, setPartnerId] = useState('');
  useEffect(() => { fetch(`/api/cars?id=${id}`).then(r => r.json()).then(d => setCar(d.car)); fetch('/api/partners?public=1').then(r => r.json()).then(d => setPartners(d.partners || [])); }, [id]);
  async function buy() {
    const res = await fetch('/api/checkout', { method: 'POST', body: JSON.stringify({ car_id: id, method, partner_id: partnerId, buyer_email: prompt('Enter your email') }), headers: { 'Content-Type': 'application/json' } });
    alert((await res.json()).message);
  }
  if (!car) return <div className="container">Loading...</div>;
  return (<div className="container"><h1>{car.title}</h1><p>VIN: {car.vin} • {car.location} • ${car.price_usd} USD • Score {car.score}/100 ✓</p><div className="card"><h3>Checkout - Buyer Chooses</h3><label>Payment Method</label><select value={method} onChange={e => setMethod(e.target.value)}><option>Card</option><option>PayPal</option><option>Bank Transfer</option></select><label>Choose Partner To Hold Your Money</label><select value={partnerId} onChange={e => setPartnerId(e.target.value)}><option value="">Select Partner</option>{partners.map(p => <option key={p.id} value={p.id}>{p.company_name} - {p.gateway_name}</option>)}</select><button onClick={buy}>Pay & Hold With Partner</button><p>Money is HELD. Seller gets nothing until you click Car Received.</p></div></div>);
}