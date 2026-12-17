import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@library.ru' },
    update: {},
    create: {
      email: 'admin@library.ru',
      name: 'Главный Библиотекарь',
      passwordHash: adminPassword,
      role: 'ADMIN',
    },
  });

  const author = await prisma.author.create({
    data: { name: 'Фёдор Достоевский', bio: 'Русский писатель' },
  });

  const genre = await prisma.genre.upsert({
    where: { name: 'Классика' },
    update: {},
    create: { name: 'Классика' },
  });

  const book = await prisma.book.create({
    data: {
      title: 'Преступление и наказание',
      description: 'Роман о Раскольникове',
      publishedYear: 1866,
      authorId: author.id,
      genreId: genre.id,
    },
  });

  await prisma.bookInstance.upsert({
    where: { inventoryNo: 'INV-001' },
    update: {},
    create: {
      bookId: book.id,
      inventoryNo: 'INV-001',
      status: 'AVAILABLE',
    },
  });

  console.log('База заполнена. Админ:', admin.email, '/ пароль: admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });