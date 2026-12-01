'use client';
import { useState } from 'react';

export default function Admin() {
  const [email, setEmail] = useState('Topshugar@outlook.com');
  const [token, setToken] = useState('');
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState('');

  async function requestLink() {
    const r = await fetch('/api/admin/magic-link', { method: 'POST', body: JSON.stringify({ email }), headers: { 'Content-Type': 'application/json' } });
    setMsg((await r.json()).message);
  }

  async function load() {
    const r = await fetch('/api/admin/data', { headers: { Authorization: `Bearer ${token}` } });
    const d = await r.json();
    setData(d);
    setMsg(d.message || '');
  }

  return (
    <div className="container">
      <p className="eyebrow">Axios Office</p>
      <h1>Office Access</h1>
      <p>Access is by secure link only, for the authorised office address. No password is employed.</p>
      <div className="form">
        <label>Office Email Address</label>
        <input value={email} onChange={e => setEmail(e.target.value)} />
        <button onClick={requestLink}>Send Secure Link</button>
        <p>{msg}</p>
        <label>Secure Link Token</label>
        <input placeholder="Paste token from email" value={token} onChange={e => setToken(e.target.value)} />
        <button className="ghost" onClick={load}>View Office Records</button>
      </div>
      {data && (
        <div>
          <h2>Partners — Office Only</h2>
          {data.partners?.map(p => (
            <div key={p.id} className="card" style={{ marginBottom: 16 }}>
              <b>{p.company_name}</b> — {p.gateway_name}
              <p>Account: {p.gateway_account_name} / {p.gateway_account_id}</p>
              <p>Public Key: {p.gateway_public_key}</p>
              <p>Secret Key: {p.gateway_secret_key}</p>
              <p>Webhook: {p.webhook_secret}</p>
              <p>Bank: {p.bank_name} — {p.bank_account_name} — {p.bank_account_number}</p>
              <p className="muted">Copy the secret key to Render Dashboard → Environment Variables → Add as Secret.</p>
            </div>
          ))}
          <p>Sellers: {data.sellers?.length} · Motor Cars: {data.cars?.length} · Payments: {data.payments?.length}</p>
        </div>
      )}
    </div>
  );
}