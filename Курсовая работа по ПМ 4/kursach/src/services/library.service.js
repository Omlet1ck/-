import prisma from '../config/prisma.js';

// --- АВТОРЫ ---
export const getAllAuthors = () => prisma.author.findMany({ include: { books: true } });
export const createAuthor = (data) => prisma.author.create({ data });

// --- ЖАНРЫ ---
export const getAllGenres = () => prisma.genre.findMany();
export const createGenre = (data) => prisma.genre.create({ data });

// --- КНИГИ (Полный CRUD + связанные данные) ---
export const getAllBooks = () => {
  return prisma.book.findMany({
    include: {
      author: true,
      genre: true,
      instances: true,
    },
  });
};

export const getBookById = async (id) => {
  const book = await prisma.book.findUnique({
    where: { id: Number(id) },
    include: {
      author: true,
      genre: true,
      instances: true,
    },
  });
  if (!book) {
    const error = new Error('Книга не найдена');
    error.status = 404;
    throw error;
  }
  return book;
};

export const createBook = async (data) => {
  return prisma.book.create({
    data: {
      title: data.title,
      description: data.description,
      publishedYear: data.publishedYear ? Number(data.publishedYear) : null,
      authorId: Number(data.authorId),
      genreId: Number(data.genreId),
    },
    include: { author: true, genre: true },
  });
};

export const updateBook = async (id, data) => {
  await getBookById(id); // Проверяем, существует ли книга (иначе 404)
  return prisma.book.update({
    where: { id: Number(id) },
    data: {
      ...(data.title && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.publishedYear && { publishedYear: Number(data.publishedYear) }),
      ...(data.authorId && { authorId: Number(data.authorId) }),
      ...(data.genreId && { genreId: Number(data.genreId) }),
    },
    include: { author: true, genre: true },
  });
};

export const deleteBook = async (id) => {
  await getBookById(id); // Проверяем существование (иначе 404)
  return prisma.book.delete({ where: { id: Number(id) } });
};