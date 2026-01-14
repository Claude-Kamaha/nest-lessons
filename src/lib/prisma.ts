import 'dotenv/config';
import { PrismaNeon } from '@prisma/adapter-neon';
import { Pool } from '@neondatabase/serverless';
import { PrismaClient } from 'generated/prisma/client';

const connectionString = process.env.DATABASE_URL;

console.log('DATABASE_URL exists:', !!connectionString);
console.log('DATABASE_URL preview:', connectionString?.substring(0, 50) + '...');

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaNeon(pool as any);

export const prisma = new PrismaClient({ adapter });