import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../stores/authStore';
import { Trip } from '@smart-travel/types';
import { FiCalendar, FiMapPin, FiPlus, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const response = await apiClient.getTrips();
      if (response.success && response.data) {
        setTrips(response.data);
      }
    } catch (error) {
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">My Trips</h1>
              <p className="text-primary-100">Plan and organize your travel adventures</p>
            </div>
            <Link
              to="/trips/new"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              <FiPlus size={20} />
              <span>Create Trip</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : trips.length === 0 ? (
          <div className="text-center py-16">
            <FiCalendar size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No trips yet</h3>
            <p className="text-gray-500 mb-6">Start planning your first adventure!</p>
            <Link
              to="/trips/new"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              <FiPlus size={20} />
              <span>Create Your First Trip</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <Link
                key={trip.id}
                to={`/trips/${trip.id}`}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold text-xl text-gray-900">{trip.title}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      trip.privacy === 'public'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {trip.privacy}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FiCalendar className="mr-2" size={16} />
                    <span>
                      {format(new Date(trip.startDate), 'MMM dd')} -{' '}
                      {format(new Date(trip.endDate), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <FiMapPin className="mr-2" size={16} />
                    <span>{trip.items.length} places</span>
                  </div>
                  {trip.budget && (
                    <div className="flex items-center">
                      <FiClock className="mr-2" size={16} />
                      <span>
                        Budget: {trip.currency} {trip.budget.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
