import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load admin stats');
      }
    };
    fetchStats();
  }, []);

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!stats) {
    return <p>Loading admin dashboard...</p>;
  }

  const cards = [
    { label: 'Users', value: stats.totals.totalUsers },
    { label: 'Cars', value: stats.totals.totalCars },
    { label: 'Bookings', value: stats.totals.totalBookings },
    { label: 'Parking Spots', value: stats.totals.totalParkingSpots }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-primary">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-6 rounded shadow text-center">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="text-3xl font-bold text-primary">{card.value}</p>
          </div>
        ))}
      </div>
      <section className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">AI & Smart Insights</h2>
        <p className="text-gray-600 text-sm">
          Ride demand prediction status: {stats.rideDemand?.demandLevel}
        </p>
        <p className="text-gray-500 text-xs">(Placeholder for upcoming ML models)</p>
      </section>
    </div>
  );
};

export default AdminDashboard;
