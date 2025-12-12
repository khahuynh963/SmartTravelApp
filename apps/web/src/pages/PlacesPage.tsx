import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../stores/authStore';
import { Place } from '@smart-travel/types';
import { FiStar, FiMapPin, FiSearch, FiFilter } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function PlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minRating, setMinRating] = useState(0);

  const categories = [
    'Restaurant',
    'Hotel',
    'Attraction',
    'Beach',
    'Mountain',
    'Museum',
    'Park',
    'Shopping',
  ];

  useEffect(() => {
    fetchPlaces();
  }, [selectedCategory, minRating]);

  const fetchPlaces = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getPlaces({
        q: searchQuery || undefined,
        category: selectedCategory || undefined,
        rating_min: minRating || undefined,
        limit: 50,
      });
      if (response.success && response.data) {
        setPlaces(response.data);
      }
    } catch (error) {
      toast.error('Failed to load places');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPlaces();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Amazing Places</h1>
          <p className="text-xl text-primary-100 mb-8">
            Discover the best destinations for your next adventure
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-3xl">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <FiSearch
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search places, cities, attractions..."
                  className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <div className="flex items-center space-x-2 mb-6">
                <FiFilter size={20} className="text-primary-600" />
                <h3 className="text-lg font-semibold">Filters</h3>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === ''
                        ? 'bg-primary-100 text-primary-700 font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === cat
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Minimum Rating
                </label>
                <div className="space-y-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                        minRating === rating
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {rating === 0 ? (
                        'All Ratings'
                      ) : (
                        <>
                          <FiStar className="text-yellow-400 fill-yellow-400 mr-1" size={16} />
                          {rating}+
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Places Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse"
                  >
                    <div className="h-48 bg-gray-200"></div>
                    <div className="p-4">
                      <div className="h-6 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : places.length === 0 ? (
              <div className="text-center py-16">
                <FiMapPin size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No places found</h3>
                <p className="text-gray-500">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">{places.length}</span> places
                    found
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {places.map((place) => (
                    <Link
                      key={place.id}
                      to={`/places/${place.id}`}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
                    >
                      <div className="relative h-48 bg-gray-200 overflow-hidden">
                        {place.photos[0] ? (
                          <img
                            src={place.photos[0]}
                            alt={place.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
                            <FiMapPin size={48} className="text-primary-300" />
                          </div>
                        )}
                        <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700">
                          {place.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
                          {place.name}
                        </h3>
                        <div className="flex items-center text-sm text-gray-600 mb-2">
                          <FiMapPin className="mr-1 flex-shrink-0" size={14} />
                          <span className="line-clamp-1">
                            {place.location.city || place.location.address}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FiStar className="text-yellow-400 fill-yellow-400 mr-1" size={16} />
                            <span className="font-semibold">{place.avgRating.toFixed(1)}</span>
                            <span className="text-sm text-gray-500 ml-1">
                              ({place.totalReviews})
                            </span>
                          </div>
                          {place.tags.length > 0 && (
                            <span className="text-xs text-gray-500">#{place.tags[0]}</span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
