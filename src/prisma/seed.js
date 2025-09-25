import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Seed roles
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin' },
  });

  const superuserRole = await prisma.role.upsert({
    where: { name: 'superuser' },
    update: {},
    create: { name: 'superuser' },
  });

  const defaultRole = await prisma.role.upsert({
    where: { name: 'user' },
    update: {},
    create: { name: 'user' },
  });

  console.log('Roles seeded:', { adminRole, superuserRole, defaultRole });

  // Seed users
  const passwordHash = await bcrypt.hash('password', 10);

  await prisma.user.upsert({
    where: { email: 'admin@arhant.com' },
    update: {},
    create: {
      email: 'admin@arhant.com',
      name: 'Admin User',
      password: passwordHash,
      roleId: adminRole.id, // link to admin role
    },
  });

  await prisma.user.upsert({
    where: { email: 'super@arhant.com' },
    update: {},
    create: {
      email: 'super@arhant.com',
      name: 'Super User',
      password: passwordHash,
      roleId: superuserRole.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'user@arhant.com' },
    update: {},
    create: {
      email: 'user@arhant.com',
      name: 'Default User',
      password: passwordHash,
      roleId: defaultRole.id,
    },
  });

  console.log('Users seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
