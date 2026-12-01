'use client';
import { useState } from 'react';

export default function Seller() {
  const [msg, setMsg] = useState('');

  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const res = await fetch('/api/sellers', { method: 'POST', body: JSON.stringify(Object.fromEntries(fd)), headers: { 'Content-Type': 'application/json' } });
    const d = await res.json();
    setMsg(d.message);
  }

  return (
    <div className="container">
      <p className="eyebrow">For Sellers</p>
      <h1>Offer a Motor Car</h1>
      <p>To offer a motor car through Axios, please provide proof of identity and ownership. Approval is granted automatically, based solely upon the completeness and consistency of your documents.</p>
      <form onSubmit={submit} className="form">
        <label>Full Name, As Shown Upon Your Identity Document</label>
        <input name="full_name" required />
        <label>Email Address</label>
        <input name="email" type="email" required />
        <label>Government Identity Document</label>
        <input name="gov_id_url" placeholder="Link to document" required />
        <label>Portrait Photograph</label>
        <input name="selfie_url" placeholder="Link to photograph" required />
        <label>Bank Name</label>
        <input name="bank_name" required />
        <label>Bank Account Name, Which Must Correspond With Your Identity Document</label>
        <input name="bank_account_name" required />
        <div style={{ marginTop: 16 }}><button>Submit Application</button></div>
      </form>
      {msg && <p style={{ marginTop: 16 }}>{msg}</p>}
      <div className="divider" />
      <h2>Listing a Motor Car</h2>
      <p>Once your application has been approved, you may list a motor car by providing the title, registration, inspection report, a minimum of eight photographs and a film of thirty seconds. The system shall examine the Vehicle Identification Number, documents and photographs before publication.</p>
    </div>
  );
}