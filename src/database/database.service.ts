import { Pool } from '@neondatabase/serverless';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaNeon } from '@prisma/adapter-neon';
import { OpenMode } from 'fs';
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit {
    constructor() {
    const connectionString = process.env.DATABASE_URL;
    
    if (!connectionString) {
      throw new Error('DATABASE_URL is not defined');
    }

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: adapter });


    // Pass the adapter to PrismaClient
    super({ adapter });
  }
    async onModuleInit() {
        await this.$connect();
    }
}
