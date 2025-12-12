import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PlacesPage from './pages/PlacesPage';
import PlaceDetailPage from './pages/PlaceDetailPage';
import TripsPage from './pages/TripsPage';
import TripDetailPage from './pages/TripDetailPage';
import BookingsPage from './pages/BookingsPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
        <Route
          path="register"
          element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/" />}
        />
        <Route path="places" element={<PlacesPage />} />
        <Route path="places/:id" element={<PlaceDetailPage />} />
        <Route
          path="trips"
          element={isAuthenticated ? <TripsPage /> : <Navigate to="/login" />}
        />
        <Route
          path="trips/:id"
          element={isAuthenticated ? <TripDetailPage /> : <Navigate to="/login" />}
        />
        <Route
          path="bookings"
          element={isAuthenticated ? <BookingsPage /> : <Navigate to="/login" />}
        />
        <Route
          path="profile"
          element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" />}
        />
        <Route
          path="admin"
          element={
            isAuthenticated && user?.role === 'admin' ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
