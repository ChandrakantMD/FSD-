import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

const AddRide = () => {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [carForm, setCarForm] = useState({ make: '', model: '', plate: '', seats: 4 });
  const [bookingForm, setBookingForm] = useState({ carId: '', pickupLocation: '', dropoffLocation: '', distanceKm: 5 });
  const [alert, setAlert] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [carRes, bookingRes] = await Promise.all([api.get('/cars'), api.get('/bookings')]);
      setCars(carRes.data);
      setBookings(bookingRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load data');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCarSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/cars', carForm);
      setAlert('Car added successfully');
      setCarForm({ make: '', model: '', plate: '', seats: 4 });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add car');
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/bookings', bookingForm);
      setAlert('Ride booking created');
      setBookingForm({ carId: '', pickupLocation: '', dropoffLocation: '', distanceKm: 5 });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create booking');
    }
  };

  const completeBooking = async (id) => {
    try {
      await api.patch(`/bookings/${id}/complete`);
      setAlert('Booking marked complete');
      loadData();
    } catch (err) {
      setError('Failed to complete booking');
    }
  };

  const triggerSOS = async () => {
    try {
      await api.post('/bookings/sos', { location: 'Unknown', notes: 'Manual trigger from dashboard' });
      setAlert('SOS alert sent');
    } catch (err) {
      setError('Failed to send SOS alert');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-primary">Ride Sharing & Safety Hub</h1>
      {alert && <p className="text-green-600 text-sm">{alert}</p>}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white p-6 rounded shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Add Driver Car</h2>
          <form className="space-y-3" onSubmit={handleCarSubmit}>
            <input
              name="make"
              placeholder="Make"
              value={carForm.make}
              onChange={(e) => setCarForm({ ...carForm, make: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="model"
              placeholder="Model"
              value={carForm.model}
              onChange={(e) => setCarForm({ ...carForm, model: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="plate"
              placeholder="Plate"
              value={carForm.plate}
              onChange={(e) => setCarForm({ ...carForm, plate: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="seats"
              type="number"
              min="1"
              value={carForm.seats}
              onChange={(e) => setCarForm({ ...carForm, seats: Number(e.target.value) })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <button type="submit" className="w-full bg-primary text-white py-2 rounded">
              Save Car
            </button>
          </form>
        </section>

        <section className="bg-white p-6 rounded shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Create Ride Booking</h2>
          <form className="space-y-3" onSubmit={handleBookingSubmit}>
            <select
              value={bookingForm.carId}
              onChange={(e) => setBookingForm({ ...bookingForm, carId: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select car</option>
              {cars.map((car) => (
                <option key={car._id} value={car._id}>
                  {car.make} {car.model} ({car.seats} seats)
                </option>
              ))}
            </select>
            <input
              name="pickupLocation"
              placeholder="Pickup location"
              value={bookingForm.pickupLocation}
              onChange={(e) => setBookingForm({ ...bookingForm, pickupLocation: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="dropoffLocation"
              placeholder="Dropoff location"
              value={bookingForm.dropoffLocation}
              onChange={(e) => setBookingForm({ ...bookingForm, dropoffLocation: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="distanceKm"
              type="number"
              min="1"
              value={bookingForm.distanceKm}
              onChange={(e) => setBookingForm({ ...bookingForm, distanceKm: Number(e.target.value) })}
              className="w-full border rounded px-3 py-2"
              required
            />
            <button type="submit" className="w-full bg-accent text-white py-2 rounded">
              Book Ride
            </button>
          </form>
        </section>
      </div>

      <section className="bg-white p-6 rounded shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Active Bookings</h2>
          <button onClick={triggerSOS} className="px-4 py-2 bg-red-600 text-white rounded">
            Trigger SOS
          </button>
        </div>
        {bookings.length === 0 ? (
          <p className="text-gray-600">No bookings yet.</p>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div key={booking._id} className="border rounded p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {booking.pickupLocation} ➜ {booking.dropoffLocation}
                  </p>
                  <p className="text-sm text-gray-600">Status: {booking.status}</p>
                </div>
                {booking.status !== 'completed' && (
                  <button
                    onClick={() => completeBooking(booking._id)}
                    className="px-3 py-1 bg-primary text-white rounded"
                  >
                    Complete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default AddRide;
