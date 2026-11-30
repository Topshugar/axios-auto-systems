import pg from 'pg';
const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

// Run once in Neon / Supabase SQL Editor:
export const SCHEMA = `
CREATE TABLE IF NOT EXISTS sellers(id SERIAL PRIMARY KEY, full_name TEXT, email TEXT UNIQUE, phone TEXT, id_verified BOOLEAN DEFAULT false, bank_name TEXT, bank_account_name TEXT, created_at TIMESTAMP DEFAULT NOW());
CREATE TABLE IF NOT EXISTS cars(id SERIAL PRIMARY KEY, seller_id INT REFERENCES sellers(id), title TEXT, brand TEXT, price NUMERIC, vin TEXT UNIQUE, condition TEXT, year INT, location TEXT, description TEXT, photos JSONB DEFAULT '[]', video_url TEXT, documents JSONB DEFAULT '[]', verification_score INT DEFAULT 0, status TEXT DEFAULT 'pending', audit_log JSONB DEFAULT '[]', created_at TIMESTAMP DEFAULT NOW());
CREATE TABLE IF NOT EXISTS payments(id SERIAL PRIMARY KEY, car_id INT REFERENCES cars(id), buyer_email TEXT, gateway_payment_id TEXT, amount NUMERIC, status TEXT DEFAULT 'held', created_at TIMESTAMP DEFAULT NOW());
`;

export const db = pool;