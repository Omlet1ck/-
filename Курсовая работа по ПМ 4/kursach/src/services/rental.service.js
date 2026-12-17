import prisma from '../config/prisma.js';

// --- ЭКЗЕМПЛЯРЫ КНИГ (Для ADMIN) ---
export const createBookInstance = async ({ bookId, inventoryNo }) => {
  const book = await prisma.book.findUnique({ where: { id: Number(bookId) } });
  if (!book) {
    const error = new Error('Книга с таким ID не найдена');
    error.status = 404;
    throw error;
  }

return prisma.bookInstance.create({
    data: {
      bookId: Number(bookId),
      inventoryNo,
      status: 'AVAILABLE',
    },
    include: { book: true },
  });
};
// --- АРЕНДА КНИГ (Для USER и ADMIN) ---

// Взять книгу в аренду (пользователь выбирает bookId, система сама находит свободный экземпляр)
export const rentBook = async (userId, bookId, days = 14) => {
  // Ищем свободный экземпляр этой книги
  const availableInstance = await prisma.bookInstance.findFirst({
    where: {
      bookId: Number(bookId),
      status: 'AVAILABLE',
    },
  });

  if (!availableInstance) {
    const error = new Error('Нет доступных экземпляров этой книги для выдачи');
    error.status = 400;
    throw error;
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + Number(days));

  // Выполняем в транзакции: создаем запись об аренде и меняем статус экземпляра
  const [rental] = await prisma.$transaction([
    prisma.bookRental.create({
      data: {
        userId: Number(userId),
        bookInstanceId: availableInstance.id,
        dueDate,
      },
      include: {
        bookInstance: {
          include: { book: true },
        },
      },
    }),
    prisma.bookInstance.update({
      where: { id: availableInstance.id },
      data: { status: 'BORROWED' },
    }),
  ]);

  return rental;
};

// Вернуть книгу
export const returnBook = async (userId, userRole, rentalId) => {
  const rental = await prisma.bookRental.findUnique({
    where: { id: Number(rentalId) },
  });

  if (!rental) {
    const error = new Error('Запись об аренде не найдена');
    error.status = 404;
    throw error;
  }

  // Проверяем, что книгу возвращает её владелец или админ
  if (rental.userId !== Number(userId) && userRole !== 'ADMIN') {
    const error = new Error('Вы не можете вернуть чужую книгу');
    error.status = 403;
    throw error;
  }

  if (rental.returnedAt) {
    const error = new Error('Эта книга уже была возвращена');
    error.status = 400;
    throw error;
  }

  // Транзакция: фиксируем дату возврата и делаем экземпляр снова доступным
  const [updatedRental] = await prisma.$transaction([
    prisma.bookRental.update({
      where: { id: Number(rentalId) },
      data: { returnedAt: new Date() },
      include: {
        bookInstance: { include: { book: true } },
      },
    }),
    prisma.bookInstance.update({
      where: { id: rental.bookInstanceId },
      data: { status: 'AVAILABLE' },
    }),
  ]);

  return updatedRental;
};

// Получить историю аренд текущего пользователя
export const getUserRentals = async (userId) => {
  return prisma.bookRental.findMany({
    where: { userId: Number(userId) },
    include: {
      bookInstance: {
        include: {
          book: {
            include: { author: true },
          },
        },
      },
    },
    orderBy: { rentedAt: 'desc' },
  });
};

// Получить все аренды (для ADMIN)
export const getAllRentals = async () => {
  return prisma.bookRental.findMany({
    include: {
      user: { select: { id: true, name: true, email: true } },
      bookInstance: { include: { book: true } },
    },
    orderBy: { rentedAt: 'desc' },
  });
};