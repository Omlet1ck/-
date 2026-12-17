import { Router } from 'express';
import * as controller from '../controllers/rental.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';

const router = Router();

// Добавление физического экземпляра книги на полку (только ADMIN)
router.post('/instances', requireAuth, requireRole('ADMIN'), controller.addInstance);

// Аренда книги (любой авторизованный пользователь)
router.post('/rentals', requireAuth, controller.rent);
router.patch('/rentals/:id/return', requireAuth, controller.returnBook);
router.get('/rentals/my', requireAuth, controller.getMyRentals);

// Просмотр всех аренд библиотеки (только ADMIN)
router.get('/rentals', requireAuth, requireRole('ADMIN'), controller.getAllRentals);

export default router;