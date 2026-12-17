import { Router } from 'express';
import * as controller from '../controllers/library.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';

const router = Router();

// Авторы
router.get('/authors', controller.getAuthors);
router.post('/authors', requireAuth, requireRole('ADMIN'), controller.createAuthor);

// Жанры
router.get('/genres', controller.getGenres);
router.post('/genres', requireAuth, requireRole('ADMIN'), controller.createGenre);

// Книги (Полный CRUD)
router.get('/books', controller.getBooks);
router.get('/books/:id', controller.getBook);
router.post('/books', requireAuth, requireRole('ADMIN'), controller.createBook);
router.patch('/books/:id', requireAuth, requireRole('ADMIN'), controller.updateBook);
router.delete('/books/:id', requireAuth, requireRole('ADMIN'), controller.deleteBook);

export default router;