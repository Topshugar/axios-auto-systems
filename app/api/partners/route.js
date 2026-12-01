export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { query, initDb } from '@/lib/db';
import { verifyPartner } from '@/lib/verify';
import { sendEmail } from '@/lib/email';

export async function GET(req) {
  await initDb();
  const { searchParams } = new URL(req.url);
  if (searchParams.get('public') === '1') {
    const rows = await query('SELECT id, company_name, gateway_name, acquiring_bank, settlement_currency, visa_secure_enabled FROM partners WHERE status=$1', ['APPROVED']);
    return Response.json({ partners: rows });
  }
  return Response.json({ partners: [] });
}

export async function POST(req) {
  await initDb();
  const b = await req.json();
  const isVisaNet = b.gateway_name && b.gateway_name.startsWith('VisaNet');
  const visaSecureOk = !isVisaNet || b.visa_secure_enabled === 'Enabled — Visa Secure Required';
  const merchantOk = !isVisaNet || (b.merchant_id && b.merchant_id.length >= 5);
  const { score, passed } = verifyPartner({ company: b.company_name, gateway: b.gateway_secret_key, bank: b.bank_account_name, pci: b.pci_proof_url });
  const finalPassed = passed && visaSecureOk && merchantOk;
  const rows = await query('INSERT INTO partners(company_name,reg_number,tax_id,country,address,director_name,director_email,gateway_name,gateway_account_name,gateway_account_id,gateway_public_key,gateway_secret_key,webhook_secret,bank_name,bank_account_name,bank_account_number,pci_proof_url,merchant_id,acquiring_bank,settlement_currency,visa_secure_enabled,score,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23) RETURNING *', [b.company_name, b.reg_number, b.tax_id, b.country, b.address, b.director_name, b.director_email, b.gateway_name, b.gateway_account_name, b.gateway_account_id, b.gateway_public_key, b.gateway_secret_key, b.webhook_secret, b.bank_name, b.bank_account_name, b.bank_account_number, b.pci_proof_url, b.merchant_id || '', b.acquiring_bank || '', b.settlement_currency || 'USD', b.visa_secure_enabled || '', score, finalPassed ? 'APPROVED' : 'REJECTED']);
  await query('INSERT INTO audit_logs(entity,entity_id,action,score) VALUES($1,$2,$3,$4)', ['partner', rows[0]?.id || 0, finalPassed ? 'APPROVED' : 'REJECTED', score]);
  try {
    await sendEmail(b.director_email, finalPassed ? 'Partner Approved — Axios' : 'Partner Not Approved — Axios', `<p>Score ${score} of 100. Status ${finalPassed ? 'APPROVED' : 'NOT APPROVED'}. ${isVisaNet ? 'VisaNet: Visa Secure must be enabled and a valid Merchant ID must be provided.' : 'The Office shall add your gateway to Render.'}</p>`);
  } catch {}
  return Response.json({ message: finalPassed ? `Partner Approved, ${score} of 100. Your gateway particulars have been retained. The Office shall add them to Render.` : `Partner Not Approved, ${score} of 100. ${isVisaNet ? 'For VisaNet, a valid Merchant ID and Visa Secure enabled are required.' : ''}` });
}