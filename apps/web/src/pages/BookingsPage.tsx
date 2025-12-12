import { useState, useEffect } from 'react';
import { apiClient } from '../stores/authStore';
import { Booking } from '@smart-travel/types';
import { FiPackage, FiClock, FiDollarSign, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await apiClient.getBookings();
      if (response.success && response.data) {
        setBookings(response.data);
      }
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
        return <FiCheckCircle size={20} />;
      case 'cancelled':
        return <FiXCircle size={20} />;
      default:
        return <FiClock size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
          <p className="text-primary-100">View and manage your reservations</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4 w-1/3"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-16">
            <FiPackage size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No bookings yet</h3>
            <p className="text-gray-500">Your reservations will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span
                        className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {getStatusIcon(booking.status)}
                        <span className="capitalize">{booking.status}</span>
                      </span>
                      <span className="text-sm text-gray-500 capitalize">{booking.type}</span>
                    </div>
                    <p className="text-sm text-gray-600">Booking ID: {booking.id.slice(0, 8)}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end text-2xl font-bold text-gray-900">
                      <FiDollarSign size={20} />
                      <span>{booking.price.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-gray-500">{booking.currency}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {booking.startTime && (
                    <div>
                      <span className="text-gray-600">Start Date:</span>
                      <p className="font-medium text-gray-900">
                        {format(new Date(booking.startTime), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  )}
                  {booking.endTime && (
                    <div>
                      <span className="text-gray-600">End Date:</span>
                      <p className="font-medium text-gray-900">
                        {format(new Date(booking.endTime), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t flex justify-end space-x-3">
                  {booking.status === 'pending' && (
                    <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      Cancel
                    </button>
                  )}
                  <button className="px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
