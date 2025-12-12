import { Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { FiHome, FiMap, FiCalendar, FiShoppingBag, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <FiMap className="text-primary-600 text-2xl" />
              <span className="font-bold text-xl text-primary-600">Smart Travel</span>
            </Link>

            <div className="flex items-center space-x-6">
              <Link to="/" className="flex items-center space-x-1 hover:text-primary-600">
                <FiHome />
                <span>Home</span>
              </Link>
              <Link to="/places" className="flex items-center space-x-1 hover:text-primary-600">
                <FiMap />
                <span>Places</span>
              </Link>
              {isAuthenticated && (
                <>
                  <Link to="/trips" className="flex items-center space-x-1 hover:text-primary-600">
                    <FiCalendar />
                    <span>Trips</span>
                  </Link>
                  <Link
                    to="/bookings"
                    className="flex items-center space-x-1 hover:text-primary-600"
                  >
                    <FiShoppingBag />
                    <span>Bookings</span>
                  </Link>
                  <Link
                    to="/profile"
                    className="flex items-center space-x-1 hover:text-primary-600"
                  >
                    <FiUser />
                    <span>{user?.name}</span>
                  </Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="flex items-center space-x-1 hover:text-primary-600">
                      <FiSettings />
                      <span>Admin</span>
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 hover:text-red-600"
                  >
                    <FiLogOut />
                    <span>Logout</span>
                  </button>
                </>
              )}
              {!isAuthenticated && (
                <>
                  <Link to="/login" className="btn btn-secondary">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-primary">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Smart Travel App. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
