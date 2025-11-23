import mongoose from 'mongoose';

const parkingSpotSchema = new mongoose.Schema(
  {
    spotNumber: { type: String, required: true, unique: true },
    location: { type: String, required: true },
    isAvailable: { type: Boolean, default: true },
    iotMeta: { type: Object, default: {} }
  },
  { timestamps: true }
);

const ParkingSpot = mongoose.model('ParkingSpot', parkingSpotSchema);
export default ParkingSpot;
