import * as rentalService from '../services/rental.service.js';

export const addInstance = async (req, res, next) => {
  try {
    const { bookId, inventoryNo } = req.body;
    if (!bookId || !inventoryNo) {
      return res.status(400).json({ message: 'Укажите bookId и inventoryNo' });
    }
    const instance = await rentalService.createBookInstance({ bookId, inventoryNo });
    res.status(201).json(instance);
  } catch (error) {
    next(error);
  }
};

export const rent = async (req, res, next) => {
  try {
    const { bookId, days } = req.body;
    if (!bookId) {
      return res.status(400).json({ message: 'Укажите bookId' });
    }
    const rental = await rentalService.rentBook(req.user.id, bookId, days);
    res.status(201).json(rental);
  } catch (error) {
    next(error);
  }
};

export const returnBook = async (req, res, next) => {
  try {
    const rental = await rentalService.returnBook(req.user.id, req.user.role, req.params.id);
    res.status(200).json(rental);
  } catch (error) {
    next(error);
  }
};

export const getMyRentals = async (req, res, next) => {
  try {
    const rentals = await rentalService.getUserRentals(req.user.id);
    res.status(200).json(rentals);
  } catch (error) {
    next(error);
  }
};

export const getAllRentals = async (req, res, next) => {
  try {
    const rentals = await rentalService.getAllRentals();
    res.status(200).json(rentals);
  } catch (error) {
    next(error);
  }
};