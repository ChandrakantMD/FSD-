import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    make: { type: String, required: true },
    model: { type: String, required: true },
    plate: { type: String, required: true, unique: true },
    seats: { type: Number, required: true, min: 1 },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const Car = mongoose.model('Car', carSchema);
export default Car;
