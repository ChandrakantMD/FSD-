import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();

  const navLinks = [
    { to: '/', label: 'Dashboard', roles: ['student'] },
    { to: '/profile', label: 'Profile', roles: ['student'] },
    { to: '/admin', label: 'Admin', roles: ['admin'] },
    { to: '/admin/internships/new', label: 'Add Internship', roles: ['admin'] },
  ].filter((link) => !link.roles || link.roles.includes(user?.role));

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold text-slate-900">Internship Finder</p>
            <p className="text-sm text-slate-500 capitalize">{user?.role}</p>
          </div>
          <nav className="flex gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={logout}
              className="rounded-md border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
              type="button"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
};

export default AppLayout;
