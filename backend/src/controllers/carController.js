import Car from '../models/Car.js';

export const addCar = async (req, res) => {
  try {
    const { make, model, plate, seats } = req.body;
    const car = await Car.create({ driver: req.user._id, make, model, plate, seats });
    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailableCars = async (req, res) => {
  try {
    const cars = await Car.find({ available: true }).populate('driver', 'name');
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
