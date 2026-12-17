import * as libraryService from '../services/library.service.js';

// Авторы
export const getAuthors = async (req, res, next) => {
  try {
    const authors = await libraryService.getAllAuthors();
    res.status(200).json(authors);
  } catch (error) {
    next(error);
  }
};

export const createAuthor = async (req, res, next) => {
  try {
    const { name, bio } = req.body;
    if (!name) return res.status(400).json({ message: 'Поле name обязательно' });
    const author = await libraryService.createAuthor({ name, bio });
    res.status(201).json(author);
  } catch (error) {
    next(error);
  }
};

// Жанры
export const getGenres = async (req, res, next) => {
  try {
    const genres = await libraryService.getAllGenres();
    res.status(200).json(genres);
  } catch (error) {
    next(error);
  }
};

export const createGenre = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Поле name обязательно' });
    const genre = await libraryService.createGenre({ name });
    res.status(201).json(genre);
  } catch (error) {
    next(error);
  }
};

// Книги
export const getBooks = async (req, res, next) => {
  try {
    const books = await libraryService.getAllBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

export const getBook = async (req, res, next) => {
  try {
    const book = await libraryService.getBookById(req.params.id);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

export const createBook = async (req, res, next) => {
  try {
    const { title, authorId, genreId } = req.body;
    if (!title || !authorId || !genreId) {
      return res.status(400).json({ message: 'Обязательные поля: title, authorId, genreId' });
    }
    const book = await libraryService.createBook(req.body);
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (req, res, next) => {
  try {
    const book = await libraryService.updateBook(req.params.id, req.body);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    await libraryService.deleteBook(req.params.id);
    res.status(200).json({ message: 'Книга успешно удалена' });
  } catch (error) {
    next(error);
  }
};