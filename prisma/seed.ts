import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Work' },
      update: {},
      create: {
        name: 'Work',
        color: '#3B82F6', // Blue
      },
    }),
    prisma.category.upsert({
      where: { name: 'Personal' },
      update: {},
      create: {
        name: 'Personal',
        color: '#10B981', // Green
      },
    }),
    prisma.category.upsert({
      where: { name: 'Shopping' },
      update: {},
      create: {
        name: 'Shopping',
        color: '#F59E0B', // Yellow
      },
    }),
    prisma.category.upsert({
      where: { name: 'Health' },
      update: {},
      create: {
        name: 'Health',
        color: '#EF4444', // Red
      },
    }),
    prisma.category.upsert({
      where: { name: 'Learning' },
      update: {},
      create: {
        name: 'Learning',
        color: '#8B5CF6', // Purple
      },
    }),
  ]);

  console.log(`✅ Created ${categories.length} categories`);

  // Create sample tasks
  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Complete project proposal',
        description: 'Write and review the Q1 project proposal for the client meeting',
        priority: 'HIGH',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        categoryId: categories.find(c => c.name === 'Work')!.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Buy groceries',
        description: 'Milk, bread, eggs, fruits, vegetables',
        priority: 'MEDIUM',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        categoryId: categories.find(c => c.name === 'Shopping')!.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Doctor appointment',
        description: 'Annual health checkup at 10:00 AM',
        priority: 'URGENT',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        categoryId: categories.find(c => c.name === 'Health')!.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Learn React hooks',
        description: 'Complete the advanced React hooks tutorial',
        priority: 'LOW',
        categoryId: categories.find(c => c.name === 'Learning')!.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Plan weekend trip',
        description: 'Research destinations and book accommodation',
        priority: 'MEDIUM',
        completed: true,
        categoryId: categories.find(c => c.name === 'Personal')!.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Update resume',
        description: 'Add recent projects and skills to resume',
        priority: 'HIGH',
        categoryId: categories.find(c => c.name === 'Work')!.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Organize home office',
        description: 'Clean desk, organize files, and set up new monitor',
        priority: 'LOW',
        completed: true,
        categoryId: categories.find(c => c.name === 'Personal')!.id,
      },
    }),
  ]);

  console.log(`✅ Created ${tasks.length} sample tasks`);
  console.log('🎉 Database seed completed!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });