import { defineConfig } from '@prisma/config';
import path from 'path';
import dotenv from 'dotenv';

// Load env variables manually
dotenv.config({ path: path.join(__dirname, '.env') });

export default defineConfig({
  schema: path.join(__dirname, './src/prisma/schema.prisma'),
});
