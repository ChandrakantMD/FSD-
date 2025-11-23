import React, { useContext, useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../App';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [parking, setParking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [carRes, bookingRes, parkingRes] = await Promise.all([
          api.get('/cars'),
          api.get('/bookings'),
          api.get('/parking')
        ]);
        setCars(carRes.data);
        setBookings(bookingRes.data);
        setParking(parkingRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-600">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <section className="bg-white p-6 rounded-lg shadow-sm flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-primary">Hello, {user?.name}</h1>
        <p className="text-gray-600">Role: {user?.role}</p>
        <p className="text-gray-600">Rewards points: {user?.rewardsPoints ?? 0}</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-3 text-primary">Ride Bookings</h2>
          {bookings.length === 0 ? (
            <p className="text-gray-600">No bookings yet.</p>
          ) : (
            <ul className="space-y-3">
              {bookings.map((booking) => (
                <li key={booking._id} className="border rounded p-3">
                  <p className="font-medium">{booking.pickupLocation} ➜ {booking.dropoffLocation}</p>
                  <p className="text-sm text-gray-600">Status: {booking.status}</p>
                  <p className="text-sm text-gray-600">CO₂ Savings: {Number(booking.co2Savings || 0).toFixed(2)} kg</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-3 text-primary">Available Cars</h2>
          {cars.length === 0 ? (
            <p className="text-gray-600">No cars available currently.</p>
          ) : (
            <ul className="space-y-3">
              {cars.map((car) => (
                <li key={car._id} className="border rounded p-3">
                  <p className="font-medium">
                    {car.make} {car.model} • Plate {car.plate}
                  </p>
                  <p className="text-sm text-gray-600">Seats: {car.seats}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-3 text-primary">Smart Parking Spots</h2>
        {parking.length === 0 ? (
          <p className="text-gray-600">No parking spots configured.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {parking.map((spot) => (
              <div key={spot._id} className="border rounded p-4">
                <p className="font-medium">Spot {spot.spotNumber}</p>
                <p className="text-sm text-gray-600">Location: {spot.location}</p>
                <p className="text-sm text-gray-600">
                  Status: {spot.isAvailable ? 'Available' : 'Occupied'}
                </p>
                <p className="text-xs text-gray-500">Prediction: {spot.prediction?.predictedAvailability}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
