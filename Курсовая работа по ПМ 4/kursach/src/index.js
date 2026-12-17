import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import libraryRoutes from './routes/library.routes.js';
import rentalRoutes from './routes/rental.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Маршруты
app.use('/api/auth', authRoutes);
app.use('/api', libraryRoutes);
app.use('/api', rentalRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API системы управления библиотекой работает!' });
});

// Централизованная обработка ошибок
app.use((err, req, res, next) => {
  if (err.code === 'P2002') {
    return res.status(409).json({ message: 'Запись с такими уникальными данными уже существует' });
  }
  if (err.code === 'P2003' || err.code === 'P2025') {
    return res.status(400).json({ message: 'Связанная запись не найдена (проверьте переданные ID)' });
  }

  const status = err.status || 500;
  const message = err.message || 'Внутренняя ошибка сервера';
  res.status(status).json({ message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});