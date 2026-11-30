'use client';
import { useState } from 'react';
export default function Seller() {
  const [msg, setMsg] = useState('');
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const res = await fetch('/api/sellers', { method: 'POST', body: JSON.stringify(Object.fromEntries(fd)), headers: { 'Content-Type': 'application/json' } });
    const d = await res.json(); setMsg(d.message);
  }
  return (<div className="container"><h1>Sell With Proof</h1><p>No human approves you. Proof = Live. 100/100 = LIVE instantly.</p><form onSubmit={submit} style={{display:'grid',gap:12,maxWidth:600}}><input name="full_name" placeholder="Full Name (as on ID)" required /><input name="email" placeholder="Email" required /><input name="gov_id_url" placeholder="Government ID URL" required /><input name="selfie_url" placeholder="Selfie URL" required /><input name="bank_name" placeholder="Bank Account Name" required /><input name="bank_account_name" placeholder="Bank Account Name (must = ID Name)" required /><button>Seller Register</button></form>{msg && <p>{msg}</p>}<h2>List A Car</h2><p>After registration, upload Title + Registration + Inspection + 8 Photos + 30s Video. System auto-verifies VIN (17 chars) + OCR + Photos.</p></div>);
}