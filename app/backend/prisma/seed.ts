import { PrismaClient, ManualStatisticType, Role } from '@prisma/client';
const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // ---- ADMIN USERS (GOOGLE AUTH ONLY) ----
  const adminEmails = [
    'fariza.souilah@gmail.com',
    'beautyzafira@gmail.com',
    'hugo.chilemme@gmail.com',
    'imornac@gmail.com',
    'jeffrey-31@hotmail.fr',
  ];

  for (const email of adminEmails) {
    const existingAdmin = await prisma.user.findUnique({
      where: { email },
    });

    if (!existingAdmin) {
      await prisma.user.create({
        data: {
          email,
          role: Role.ADMIN,
        },
      });

      console.log(`✅ Created admin user: ${email}`);
    } else {
      console.log(`↩️  Admin user already exists: ${email}`);
    }
  }

  // ---- MANUAL STATISTICS ----
  console.log('🌱 Seeding manual statistics...');

  const types: ManualStatisticType[] = [
    ManualStatisticType.BENEFICIARIES,
    ManualStatisticType.CLOTHES_KG,
    ManualStatisticType.WORKSHOPS,
  ];

  for (const type of types) {
    const existing = await prisma.manualStatistic.findUnique({
      where: { type },
    });

    if (!existing) {
      await prisma.manualStatistic.create({
        data: {
          type,
          totalQuantity: 0,
        },
      });
      console.log(`✅ Created manual statistic: ${type}`);
    } else {
      console.log(`↩️  Manual statistic already exists: ${type}`);
    }
  }

  console.log('✅ Seeding completed.');
}

// ---- EXECUTION ----
main()
  .catch((err: unknown) => {
    if (err instanceof Error) {
      console.error('❌ Error during seeding:', err.message);
    } else {
      console.error('❌ Unknown error during seeding:', err);
    }
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
