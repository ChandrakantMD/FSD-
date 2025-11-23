import User from '../models/User.js';
import Car from '../models/Car.js';
import Booking from '../models/Booking.js';
import ParkingSpot from '../models/ParkingSpot.js';
import { predictRideDemand } from '../ai/rideDemandPrediction.js';

export const getStats = async (req, res) => {
  try {
    const [totalUsers, totalCars, totalBookings, totalParkingSpots] = await Promise.all([
      User.countDocuments(),
      Car.countDocuments(),
      Booking.countDocuments(),
      ParkingSpot.countDocuments()
    ]);
    res.json({
      totals: { totalUsers, totalCars, totalBookings, totalParkingSpots },
      rideDemand: predictRideDemand({ city: 'global' })
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
