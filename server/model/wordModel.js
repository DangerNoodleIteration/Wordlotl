import '../db/supabaseClient.js';
// import dotenv from 'dotenv';
// import 'dotenv/config';
// dotenv.config({ path: '../../.env' });
import { Pool } from 'pg';

console.log('process.env', process.env.PG_URI);

const PG_URI = process.env.PG_URI;

if (!PG_URI) {
  throw new Error('❌ PG_URI not found in environment variables');
}

const pool = new Pool({ connectionString: PG_URI });

export const db = {
  query: (text, params, callback) => {
    console.log('📋 executed query', text);
    return pool.query(text, params, callback);
  },
};
