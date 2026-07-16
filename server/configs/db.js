import dotenv from 'dotenv';
import { neon } from '@neondatabase/serverless';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined. Please add it to server/.env or your environment.');
}

const sql = neon(process.env.DATABASE_URL);

export default sql;

