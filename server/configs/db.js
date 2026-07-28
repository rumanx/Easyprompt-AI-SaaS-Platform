import dotenv from 'dotenv';
import postgres from 'postgres';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in server/.env');
}

const sql = postgres(process.env.DATABASE_URL);

export default sql;