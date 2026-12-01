'use client';
import { useState } from 'react';

export default function Partner() {
  const [msg, setMsg] = useState('');
  const [gateway, setGateway] = useState('Stripe');
  const isVisaNet = gateway.startsWith('VisaNet');

  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const res = await fetch('/api/partners', { method: 'POST', body: JSON.stringify(Object.fromEntries(fd)), headers: { 'Content-Type': 'application/json' } });
    const d = await res.json();
    setMsg(d.message);
  }

  return (
    <div className="container">
      <p className="eyebrow">Partnership Programme</p>
      <h1>Become A Partner</h1>
      <p>Partners are verified gateway proprietors who hold buyers&apos; funds in escrow. Applications are examined automatically. Gateway particulars submitted here are visible only to the Axios Office.</p>
      <form onSubmit={submit} className="form">
        <h2>Company Particulars</h2>
        <label>Company Name, As Shown Upon Registration</label>
        <input name="company_name" required />
        <label>Registration Number</label>
        <input name="reg_number" required />
        <label>Tax Identification Number</label>
        <input name="tax_id" required />
        <label>Country</label>
        <input name="country" required />
        <label>Registered Address</label>
        <input name="address" required />
        <h2>Director Particulars</h2>
        <label>Director Full Name, As Shown Upon Identity Document</label>
        <input name="director_name" required />
        <label>Director Email Address</label>
        <input name="director_email" type="email" required />
        <h2>Gateway Particulars — Submitted To The Axios Office</h2>
        <label>Gateway Provider</label>
        <select name="gateway_name" value={gateway} onChange={e => setGateway(e.target.value)}>
          <option>Stripe</option>
          <option>PayPal Pro</option>
          <option>Checkout.com</option>
          <option>Adyen</option>
          <option>Authorize.net</option>
          <option>2Checkout</option>
          <option>Verifone</option>
          <option>VisaNet - Sampath Bank</option>
          <option>VisaNet - Commercial Bank</option>
          <option>VisaNet - Hatton National Bank</option>
          <option>VisaNet - Seylan Bank</option>
          <option>VisaNet - CyberSource (Visa)</option>
        </select>

        {isVisaNet && (
          <>
            <label>VisaNet Merchant ID, As Issued By The Acquiring Bank</label>
            <input name="merchant_id" required placeholder="e.g. 123456789" />
            <label>Acquiring Bank</label>
            <select name="acquiring_bank" required>
              <option>Sampath Bank</option>
              <option>Commercial Bank</option>
              <option>Hatton National Bank</option>
              <option>Seylan Bank</option>
              <option>Other VisaNet Acquirer</option>
            </select>
            <label>Settlement Currency</label>
            <select name="settlement_currency" required>
              <option>USD</option>
              <option>LKR</option>
            </select>
            <label>Visa Secure / 3-D Secure 2.0</label>
            <select name="visa_secure_enabled" required>
              <option>Enabled — Visa Secure Required</option>
              <option>Not Enabled</option>
            </select>
            <p className="muted">VisaNet Partners must have Visa Secure enabled. Applications without Visa Secure shall not be approved for VisaNet transactions.</p>
          </>
        )}

        <label>Gateway Account Name, Which Must Correspond With The Company Name</label>
        <input name="gateway_account_name" required />
        <label>Gateway Account Identifier</label>
        <input name="gateway_account_id" required />
        <label>Gateway Public Key</label>
        <input name="gateway_public_key" required />
        <label>Gateway Secret Key</label>
        <input name="gateway_secret_key" required />
        <label>Webhook Secret, If Applicable</label>
        <input name="webhook_secret" />
        <label>Evidence Of PCI DSS Compliance</label>
        <input name="pci_proof_url" placeholder="Link to evidence" required />
        <h2>Bank Particulars</h2>
        <label>Bank Name</label>
        <input name="bank_name" required />
        <label>Bank Account Name, Which Must Correspond With The Company Name</label>
        <input name="bank_account_name" required />
        <label>Bank Account Number</label>
        <input name="bank_account_number" required />
        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <input type="checkbox" required style={{ width: 20 }} />
          <span>I agree to the Axios Partnership Agreement, Chargeback and Refund Policy, and to hold funds until the buyer confirms receipt.</span>
        </label>
        <div style={{ marginTop: 16 }}><button>Submit Partnership Application</button></div>
      </form>
      {msg && <p style={{ marginTop: 16 }}>{msg}</p>}
    </div>
  );
}