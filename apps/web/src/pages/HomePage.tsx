import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiClient, useAuthStore } from '../stores/authStore';
import { Place } from '@smart-travel/types';
import {
  FiStar,
  FiMapPin,
  FiTrendingUp,
  FiCompass,
  FiAward,
  FiUsers,
  FiGlobe,
  FiArrowRight,
} from 'react-icons/fi';

export default function HomePage() {
  const [recommendations, setRecommendations] = useState<Place[]>([]);
  const [popularPlaces, setPopularPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Load places regardless of location
      const placesRes = await apiClient.getPlaces({ limit: 12 });
      const allPlaces = placesRes.data || [];

      // Split into recommendations and popular
      setRecommendations(allPlaces.slice(0, 6));
      setPopularPlaces(allPlaces.slice(6, 12));
      setLoading(false);
    } catch (error) {
      console.error('Failed to load data:', error);
      // Show mock data if API fails
      setPopularPlaces([]);
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <FiTrendingUp size={16} />
              <span>AI-Powered Travel Planning</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Discover Your Next
              <span className="block text-primary-200">Adventure</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Explore amazing destinations, create personalized trips, and experience the world like
              never before
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/places"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-all transform hover:scale-105 shadow-xl"
              >
                <FiCompass size={20} />
                <span>Explore Places</span>
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-400 transition-all border-2 border-white/30"
                >
                  <span>Get Started Free</span>
                  <FiArrowRight size={20} />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Wave Shape */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
              fill="#F9FAFB"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Curated Destinations</h3>
              <p className="text-gray-600">Handpicked places from local experts and travelers</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Community Driven</h3>
              <p className="text-gray-600">Real reviews from real travelers around the world</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Global Coverage</h3>
              <p className="text-gray-600">Thousands of destinations across the globe</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="space-y-16">
            {/* Loading Skeleton */}
            <div>
              <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse"
                  >
                    <div className="h-48 bg-gray-200"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Recommendations */}
            {recommendations.length > 0 && (
              <section className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                      Recommended for You
                    </h2>
                    <p className="text-gray-600">Personalized picks based on your preferences</p>
                  </div>
                  <Link
                    to="/places"
                    className="hidden md:flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <span>View All</span>
                    <FiArrowRight size={20} />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendations.map((place) => (
                    <PlaceCard key={place.id} place={place} />
                  ))}
                </div>
              </section>
            )}

            {/* Popular Places */}
            {popularPlaces.length > 0 ? (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                      Popular Destinations
                    </h2>
                    <p className="text-gray-600">Most loved places by our community</p>
                  </div>
                  <Link
                    to="/places"
                    className="hidden md:flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <span>View All</span>
                    <FiArrowRight size={20} />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {popularPlaces.map((place) => (
                    <PlaceCard key={place.id} place={place} compact />
                  ))}
                </div>
              </section>
            ) : (
              <section className="text-center py-16">
                <FiMapPin size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-2xl font-bold text-gray-700 mb-2">Start Exploring</h3>
                <p className="text-gray-600 mb-6">No data available yet. Check back soon!</p>
                <Link
                  to="/places"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  <FiCompass size={20} />
                  <span>Browse All Places</span>
                </Link>
              </section>
            )}
          </>
        )}
      </div>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of travelers discovering amazing places around the world
            </p>
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-all transform hover:scale-105 shadow-xl"
            >
              <span>Sign Up Now</span>
              <FiArrowRight size={20} />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function PlaceCard({ place, compact = false }: { place: Place; compact?: boolean }) {
  return (
    <Link
      to={`/places/${place.id}`}
      className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1"
    >
      <div
        className={`relative ${compact ? 'h-40' : 'h-48'} bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden`}
      >
        {place.photos && place.photos[0] ? (
          <img
            src={place.photos[0]}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FiMapPin size={48} className="text-primary-300" />
          </div>
        )}
        <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
          {place.category}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
          {place.name}
        </h3>
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <FiMapPin className="mr-1 flex-shrink-0" size={14} />
          <span className="line-clamp-1">
            {place.location.city || place.location.address || 'Unknown'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FiStar className="text-yellow-400 fill-yellow-400 mr-1" size={16} />
            <span className="font-semibold text-gray-900">{place.avgRating.toFixed(1)}</span>
            <span className="text-sm text-gray-500 ml-1">({place.totalReviews})</span>
          </div>
          {place.tags && place.tags.length > 0 && !compact && (
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              #{place.tags[0]}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
