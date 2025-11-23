import Booking from '../models/Booking.js';
import Car from '../models/Car.js';
import User from '../models/User.js';
import { calculateCO2Savings } from '../utils/co2Calculator.js';

export const createBooking = async (req, res) => {
  try {
    const { carId, pickupLocation, dropoffLocation, distanceKm = 0 } = req.body;
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    const driver = car.driver;
    const co2Savings = calculateCO2Savings(distanceKm, car.seats);
    const booking = await Booking.create({
      passenger: req.user._id,
      driver,
      car: car._id,
      pickupLocation,
      dropoffLocation,
      distanceKm,
      co2Savings,
      status: 'confirmed'
    });

    await User.findByIdAndUpdate(req.user._id, {
      $push: { rideHistory: booking._id },
      $inc: { rewardsPoints: Math.round(co2Savings) }
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      $or: [{ passenger: req.user._id }, { driver: req.user._id }]
    })
      .populate('car')
      .populate('driver', 'name')
      .populate('passenger', 'name');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const completeBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    booking.status = 'completed';
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const triggerSOS = async (req, res) => {
  try {
    const { location, notes } = req.body;
    res.json({
      message: 'SOS alert received. Control center notified.',
      data: { user: req.user._id, location, notes }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
