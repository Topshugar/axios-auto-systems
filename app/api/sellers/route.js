import { query, initDb } from '@/lib/db';
import { verifySeller } from '@/lib/verify';
import { sendEmail } from '@/lib/email';
export async function POST(req) {
  await initDb();
  const b = await req.json();
  const { score, passed } = verifySeller({ govId: b.gov_id_url, selfie: b.selfie_url, bankName: b.bank_account_name, idName: b.full_name });
  const rows = await query('INSERT INTO sellers(full_name,email,gov_id_url,selfie_url,bank_name,bank_account_name,score,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *', [b.full_name, b.email, b.gov_id_url, b.selfie_url, b.bank_name, b.bank_account_name, score, passed ? 'APPROVED' : 'REJECTED']);
  await query('INSERT INTO audit_logs(entity,entity_id,action,score) VALUES($1,$2,$3,$4)', ['seller', rows[0].id, passed ? 'APPROVED' : 'REJECTED', score]);
  try { await sendEmail(b.email, passed ? 'Seller Approved - Axios' : 'Seller Rejected - Axios', `<p>Your score: ${score}/100. Status: ${passed ? 'APPROVED' : 'REJECTED'}</p>`); } catch {}
  return Response.json({ message: passed ? `Approved! Score ${score}/100. You can now list cars.` : `Rejected. Score ${score}/100. Check ID, Selfie, Bank Name = ID Name.` });
}