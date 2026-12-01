'use client';
import { use, useEffect, useState } from 'react';

export default function CarDetail({ params }) {
  const { id } = use(params);
  const [car, setCar] = useState(null);
  const [partners, setPartners] = useState([]);
  const [method, setMethod] = useState('Visa Card (VisaNet - Sri Lanka)');
  const [partnerId, setPartnerId] = useState('');

  useEffect(() => {
    fetch(`/api/cars?id=${id}`).then(r => r.json()).then(d => setCar(d.car));
    fetch('/api/partners?public=1').then(r => r.json()).then(d => setPartners(d.partners || []));
  }, [id]);

  const isVisaNet = method === 'Visa Card (VisaNet - Sri Lanka)';
  const visiblePartners = isVisaNet ? partners.filter(p => p.gateway_name && p.gateway_name.startsWith('VisaNet')) : partners;

  async function buy() {
    if (!partnerId) { alert('Please select a Partner to hold your funds.'); return; }
    const email = prompt('Please enter your email address');
    if (!email) return;
    const res = await fetch('/api/checkout', { method: 'POST', body: JSON.stringify({ car_id: id, method, partner_id: partnerId, buyer_email: email }), headers: { 'Content-Type': 'application/json' } });
    alert((await res.json()).message);
  }

  if (!car) return <div className="container"><p>Loading motor car particulars…</p></div>;

  return (
    <div className="container">
      <p className="eyebrow">Motor Car Provenance</p>
      <h1>{car.title}</h1>
      <p>Vehicle Identification Number: {car.vin} · Location: {car.location} · Price: ${car.price_usd} in United States dollars</p>
      <p className="muted">This motor car has completed full verification and is approved for listing.</p>
      <div className="card" style={{ marginTop: 32, maxWidth: 640 }}>
        <h3>Proceed To Payment</h3>
        <p>The buyer selects how to pay and which verified Partner shall hold the funds in escrow.</p>
        <label>Method of Payment</label>
        <select value={method} onChange={e => { setMethod(e.target.value); setPartnerId(''); }}>
          <option>Visa Card (VisaNet - Sri Lanka)</option>
          <option>Card</option>
          <option>PayPal</option>
          <option>Bank Transfer</option>
        </select>

        {isVisaNet && <p className="muted">VisaNet payment. Processed through VisaNet with Visa Secure / 3-D Secure 2.0. Settlement by the acquiring bank in Sri Lanka. Only verified VisaNet Partners are shown below.</p>}

        <label>Select A Partner To Hold Your Funds</label>
        <select value={partnerId} onChange={e => setPartnerId(e.target.value)}>
          <option value="">Select a Partner</option>
          {visiblePartners.map(p => <option key={p.id} value={p.id}>{p.company_name} — {p.gateway_name} — {p.acquiring_bank || ''} — {p.settlement_currency || 'USD'}</option>)}
        </select>

        {isVisaNet && visiblePartners.length === 0 && <p className="muted">No verified VisaNet Partner is at present available. Please return shortly.</p>}

        <div style={{ marginTop: 20 }}><button onClick={buy}>Pay And Hold In Escrow</button></div>
        <p className="muted" style={{ marginTop: 16 }}>Funds shall be held until you confirm that the motor car has been received. The seller shall receive nothing before that confirmation.</p>
      </div>
    </div>
  );
}