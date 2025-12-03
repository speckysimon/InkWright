import { PrismaClient } from '../generated/prisma';
import * as bcrypt from 'bcrypt';
import { ensureSharpEndDemoProject } from '../src/demo/sharpEndDemo';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Create demo user (or fetch existing)
  const email = 'author@thesharpend.com';
  const password = 'password123';
  const passwordHash = await bcrypt.hash(password, 10);

  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name: 'Demo Author',
        role: 'writer',
        emailVerified: true,
      },
    });
    console.log(`✅ Created user: ${email}`);
  } else {
    console.log(`ℹ️  User already exists: ${email}`);
  }

  // 2. Ensure "The Sharp End" demo project exists for this user
  const project = await ensureSharpEndDemoProject(prisma, user.id);
  console.log(`✅ Demo project ready: "${project.title}"`);

  console.log('🎉 Seed complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
