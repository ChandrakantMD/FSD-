import ParkingSpot from '../models/ParkingSpot.js';
import { predictParkingAvailability } from '../ai/parkingPrediction.js';

export const createSpot = async (req, res) => {
  try {
    const spot = await ParkingSpot.create(req.body);
    res.status(201).json(spot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSpots = async (req, res) => {
  try {
    const spots = await ParkingSpot.find();
    const enriched = spots.map((spot) => ({
      ...spot.toObject(),
      prediction: predictParkingAvailability(spot)
    }));
    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSpot = async (req, res) => {
  try {
    const { id } = req.params;
    const spot = await ParkingSpot.findByIdAndUpdate(id, req.body, { new: true });
    if (!spot) {
      return res.status(404).json({ message: 'Spot not found' });
    }
    res.json(spot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSpot = async (req, res) => {
  try {
    const { id } = req.params;
    const spot = await ParkingSpot.findByIdAndDelete(id);
    if (!spot) {
      return res.status(404).json({ message: 'Spot not found' });
    }
    res.json({ message: 'Spot deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const spot = await ParkingSpot.findById(id);
    if (!spot) {
      return res.status(404).json({ message: 'Spot not found' });
    }
    spot.isAvailable = !spot.isAvailable;
    await spot.save();
    res.json(spot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
