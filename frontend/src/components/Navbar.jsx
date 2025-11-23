import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';

const Navbar = () => {
  const { user, handleLogout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/dashboard" className="text-2xl font-semibold text-primary">
          Unified Green Mobility
        </Link>
        {user && (
          <div className="flex items-center gap-4 text-sm">
            <Link to="/dashboard" className="hover:text-primary">
              Dashboard
            </Link>
            <Link to="/add-ride" className="hover:text-primary">
              Ride & Cars
            </Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="hover:text-primary">
                Admin
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="px-3 py-1 rounded bg-primary text-white hover:bg-green-900"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
