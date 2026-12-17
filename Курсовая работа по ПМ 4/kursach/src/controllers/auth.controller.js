import * as authService from '../services/auth.service.js';

export const register = async (req, res, next) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({ message: 'Заполните email, name и password' });
    }

    const user = await authService.registerUser({ email, name, password });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Введите email и password' });
    }

    const data = await authService.loginUser({ email, password });
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};