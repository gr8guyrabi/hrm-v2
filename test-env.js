import { config } from 'dotenv';

config();

const url = process.env.DATABASE_URL;
console.log('Raw DATABASE_URL from .env:\n', url);

// Try parsing with WHATWG URL (same parser Prisma uses)
try {
  const parsed = new URL(url);
  console.log('\n✅ Parsed successfully!\n');
  console.log('protocol:', parsed.protocol);
  console.log('username:', parsed.username);
  console.log('password:', parsed.password);
  console.log('host:', parsed.hostname);
  console.log('port:', parsed.port);
  console.log('database:', parsed.pathname.replace('/', ''));
  console.log('params:', parsed.searchParams.toString());
} catch (err) {
  console.error('\n❌ Failed to parse DATABASE_URL:', err.message);
}
