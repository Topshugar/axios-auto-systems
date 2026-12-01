export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { query, initDb } from '@/lib/db';
import { verifySeller } from '@/lib/verify';
import { sendEmail } from '@/lib/email';

export async function POST(req) {
  await initDb();
  const b = await req.json();
  const { score, passed } = verifySeller({ govId: b.gov_id_url, selfie: b.selfie_url, bankName: b.bank_account_name, idName: b.full_name });
  const rows = await query('INSERT INTO sellers(full_name,email,gov_id_url,selfie_url,bank_name,bank_account_name,score,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *', [b.full_name, b.email, b.gov_id_url, b.selfie_url, b.bank_name, b.bank_account_name, score, passed ? 'APPROVED' : 'REJECTED']);
  await query('INSERT INTO audit_logs(entity,entity_id,action,score) VALUES($1,$2,$3,$4)', ['seller', rows[0]?.id || 0, passed ? 'APPROVED' : 'REJECTED', score]);
  try {
    await sendEmail(b.email, passed ? 'Seller Approved — Axios' : 'Seller Not Approved — Axios', `<p>Your score: ${score} of 100. Status: ${passed ? 'APPROVED' : 'NOT APPROVED'}.</p>`);
  } catch {}
  return Response.json({ message: passed ? `Approved. Score ${score} of 100. You may now list motor cars.` : `Not approved. Score ${score} of 100. Please examine your identity document, portrait photograph, and ensure the bank account name corresponds with the name upon your identity document.` });
}