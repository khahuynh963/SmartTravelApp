import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Place, PlaceReview } from '@smart-travel/types';
import { apiClient, useAuthStore } from '../stores/authStore';
import {
  FiStar,
  FiMapPin,
  FiClock,
  FiPhone,
  FiGlobe,
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
  FiDollarSign,
  FiHeart,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function PlaceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [place, setPlace] = useState<Place | null>(null);
  const [reviews, setReviews] = useState<PlaceReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getPlaceById(id!);
        if (response.success && response.data) {
          setPlace(response.data);
          setReviews(response.data.reviews || []);
        } else {
          throw new Error('Place not found');
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Failed to load place';
        setError(errorMsg);
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPlace();
    }
  }, [id]);

  const nextImage = () => {
    if (place && place.photos.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % place.photos.length);
    }
  };

  const prevImage = () => {
    if (place && place.photos.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + place.photos.length) % place.photos.length);
    }
  };

  const toggleFavorite = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add favorites');
      return;
    }
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading place details...</p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
          <p className="text-red-600 mb-6">{error || 'Place not found'}</p>
          <button
            onClick={() => navigate('/places')}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <FiArrowLeft />
            <span>Back to Places</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Image Gallery */}
      <div className="relative bg-black">
        {place.photos && place.photos.length > 0 ? (
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
            <img
              src={place.photos[currentImageIndex]}
              alt={place.name}
              className="w-full h-full object-cover opacity-90"
            />

            {/* Image Navigation */}
            {place.photos.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
                >
                  <FiChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
                >
                  <FiChevronRight size={24} />
                </button>

                {/* Image Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {place.photos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? 'bg-white w-8'
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
        ) : (
          <div className="h-[400px] md:h-[500px] bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <FiMapPin size={80} className="text-white/30" />
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate('/places')}
          className="absolute top-4 left-4 flex items-center space-x-2 px-4 py-2 bg-black/50 hover:bg-black/70 text-white rounded-lg transition-colors backdrop-blur-sm"
        >
          <FiArrowLeft />
          <span className="hidden sm:inline">Back</span>
        </button>

        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-sm"
        >
          <FiHeart size={24} className={isFavorite ? 'fill-red-500 text-red-500' : ''} />
        </button>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-6">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                      {place.name}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600">
                      <div className="flex items-center">
                        <FiMapPin className="mr-1 flex-shrink-0" size={18} />
                        <span className="text-sm md:text-base">
                          {place.location.city || place.location.address}
                        </span>
                      </div>
                      <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                        <FiStar className="text-yellow-500 mr-1" size={18} />
                        <span className="font-semibold text-gray-900">
                          {place.avgRating.toFixed(1)}
                        </span>
                        <span className="text-sm text-gray-600 ml-1">({place.totalReviews})</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium whitespace-nowrap ml-4">
                    {place.category}
                  </span>
                </div>

                {/* Description */}
                {place.description && (
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                      {place.description}
                    </p>
                  </div>
                )}
              </div>

              {/* Tags */}
              {place.tags && place.tags.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {place.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition-colors cursor-default"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              {isAuthenticated && (
                <div className="flex flex-wrap gap-3 pt-6 border-t">
                  <Link
                    to={`/trips?addPlace=${place.id}`}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <FiCalendar size={18} />
                    <span>Add to Trip</span>
                  </Link>
                  <button className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
                    <FiDollarSign size={18} />
                    <span>Book Now</span>
                  </button>
                </div>
              )}
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Reviews ({reviews.length})</h2>
                {isAuthenticated && (
                  <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors">
                    Write Review
                  </button>
                )}
              </div>

              {reviews && reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b border-gray-200 last:border-0 pb-6 last:pb-0"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-700 font-semibold text-lg">
                              {review.user?.name?.charAt(0) || 'U'}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold text-gray-900">
                                {review.user?.name || 'Anonymous'}
                              </p>
                              <div className="flex items-center mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <FiStar
                                    key={i}
                                    size={16}
                                    className={
                                      i < review.rating
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : 'text-gray-300'
                                    }
                                  />
                                ))}
                                <span className="ml-2 text-sm text-gray-600">
                                  {review.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          {review.comment && (
                            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                          )}
                          {review.photos && review.photos.length > 0 && (
                            <div className="flex gap-2 mt-3 overflow-x-auto">
                              {review.photos.map((photo, idx) => (
                                <img
                                  key={idx}
                                  src={photo}
                                  alt={`Review ${idx + 1}`}
                                  className="w-24 h-24 object-cover rounded-lg"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FiStar size={48} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Information</h3>

              {/* Metadata */}
              <div className="space-y-4">
                {place.metadata?.openingHours && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <FiClock className="text-blue-600" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">Opening Hours</p>
                      <p className="text-sm text-gray-600 mt-1">{place.metadata.openingHours}</p>
                    </div>
                  </div>
                )}

                {place.metadata?.phone && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                      <FiPhone className="text-green-600" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">Phone</p>
                      <a
                        href={`tel:${place.metadata.phone}`}
                        className="text-sm text-green-600 hover:underline mt-1 block"
                      >
                        {place.metadata.phone}
                      </a>
                    </div>
                  </div>
                )}

                {place.metadata?.website && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                      <FiGlobe className="text-purple-600" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">Website</p>
                      <a
                        href={place.metadata.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-purple-600 hover:underline mt-1 block break-all"
                      >
                        Visit website →
                      </a>
                    </div>
                  </div>
                )}

                {place.metadata?.priceRange && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                      <FiDollarSign className="text-yellow-600" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">Price Range</p>
                      <p className="text-sm text-gray-600 mt-1">{place.metadata.priceRange}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Map Placeholder */}
              <div className="mt-6 pt-6 border-t">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Location</h4>
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <FiMapPin size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">Map view</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  {place.location.address || place.location.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
