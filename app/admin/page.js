'use client';
import { useState } from 'react';
export default function Admin() {
  const [email, setEmail] = useState('Topshugar@outlook.com'); const [token, setToken] = useState(''); const [data, setData] = useState(null); const [msg, setMsg] = useState('');
  async function requestLink() {
    const r = await fetch('/api/admin/magic-link', { method: 'POST', body: JSON.stringify({ email }), headers: { 'Content-Type': 'application/json' } });
    setMsg((await r.json()).message);
  }
  async function load() {
    const r = await fetch('/api/admin/data', { headers: { Authorization: `Bearer ${token}` } });
    const d = await r.json(); setData(d); setMsg(d.message || '');
  }
  return (<div className="container"><h1>Admin - View Only</h1><p>Only Topshugar@outlook.com can log in. Magic Link only. No password.</p><input value={email} onChange={e => setEmail(e.target.value)} /><button onClick={requestLink}>Send Magic Link</button><p>{msg}</p><input placeholder="Paste Magic Link Token (from email link)" value={token} onChange={e => setToken(e.target.value)} /><button onClick={load}>View Admin Data</button>{data && (<div><h2>Partners (Full Info - Admin Only)</h2>{data.partners?.map(p => (<div key={p.id} className="card"><b>{p.company_name}</b> - {p.gateway_name} - Score {p.score}<p>Account: {p.gateway_account_name} / {p.gateway_account_id}</p><p>Public Key: {p.gateway_public_key}</p><p>Secret Key: {p.gateway_secret_key}</p><p>Webhook: {p.webhook_secret}</p><p>Bank: {p.bank_name} - {p.bank_account_name} - {p.bank_account_number}</p><p style={{color:'#C9A227'}}>Copy Secret Key to Vercel Dashboard → Environment Variables → Add as Secret</p></div>))}<h2>Sellers / Cars / Payments</h2><p>Sellers: {data.sellers?.length} | Cars: {data.cars?.length} | Payments: {data.payments?.length}</p></div>)}</div>);
}