import { Pool } from 'pg';

let pool = null;

function getPool() {
  if (!pool) {
    if (!process.env.DATABASE_URL) return null;
    pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  }
  return pool;
}

export async function query(text, params) {
  const p = getPool();
  if (!p) return [];
  const res = await p.query(text, params);
  return res.rows;
}

export async function initDb() {
  const p = getPool();
  if (!p) return;
  await p.query(`CREATE TABLE IF NOT EXISTS sellers(id SERIAL PRIMARY KEY, full_name TEXT, email TEXT, gov_id_url TEXT, selfie_url TEXT, bank_name TEXT, bank_account_name TEXT, score INT, status TEXT, created_at TIMESTAMPTZ DEFAULT NOW());`);
  await p.query(`CREATE TABLE IF NOT EXISTS cars(id SERIAL PRIMARY KEY, seller_id INT, title TEXT, vin TEXT, price_usd NUMERIC, location TEXT, photos TEXT[], video_url TEXT, score INT, status TEXT, created_at TIMESTAMPTZ DEFAULT NOW());`);
  await p.query(`CREATE TABLE IF NOT EXISTS partners(id SERIAL PRIMARY KEY, company_name TEXT, reg_number TEXT, tax_id TEXT, country TEXT, address TEXT, director_name TEXT, director_email TEXT, gateway_name TEXT, gateway_account_name TEXT, gateway_account_id TEXT, gateway_public_key TEXT, gateway_secret_key TEXT, webhook_secret TEXT, bank_name TEXT, bank_account_name TEXT, bank_account_number TEXT, pci_proof_url TEXT, merchant_id TEXT, acquiring_bank TEXT, settlement_currency TEXT, visa_secure_enabled TEXT, score INT, status TEXT, created_at TIMESTAMPTZ DEFAULT NOW());`);
  await p.query(`CREATE TABLE IF NOT EXISTS payments(id SERIAL PRIMARY KEY, car_id INT, buyer_email TEXT, partner_id INT, method TEXT, amount_usd NUMERIC, status TEXT, created_at TIMESTAMPTZ DEFAULT NOW());`);
  await p.query(`CREATE TABLE IF NOT EXISTS audit_logs(id SERIAL PRIMARY KEY, entity TEXT, entity_id INT, action TEXT, score INT, created_at TIMESTAMPTZ DEFAULT NOW());`);
  await p.query(`ALTER TABLE partners ADD COLUMN IF NOT EXISTS merchant_id TEXT;`);
  await p.query(`ALTER TABLE partners ADD COLUMN IF NOT EXISTS acquiring_bank TEXT;`);
  await p.query(`ALTER TABLE partners ADD COLUMN IF NOT EXISTS settlement_currency TEXT;`);
  await p.query(`ALTER TABLE partners ADD COLUMN IF NOT EXISTS visa_secure_enabled TEXT;`);
}