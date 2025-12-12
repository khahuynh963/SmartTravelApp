export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  role: 'user' | 'provider' | 'admin' | 'driver';
  preferences?: UserPreferences;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  categories?: string[];
  budget?: string;
  travelStyle?: string;
}

export interface Location {
  type: 'Point';
  coordinates: [number, number]; // [lng, lat]
  address?: string;
  city?: string;
  country?: string;
}

export interface Place {
  id: string;
  name: string;
  slug: string;
  description?: string;
  category: string;
  location: Location;
  avgRating: number;
  totalReviews: number;
  photos: string[];
  tags: string[];
  createdBy?: string;
  status: 'pending' | 'approved' | 'rejected';
  metadata?: PlaceMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface PlaceMetadata {
  openingHours?: string;
  phone?: string;
  website?: string;
  priceRange?: string;
}

export interface PlaceReview {
  id: string;
  userId: string;
  placeId: string;
  rating: number;
  comment?: string;
  photos: string[];
  createdAt: string;
  user?: Partial<User>;
}

export interface TripItem {
  placeId: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  note?: string;
  order: number;
  place?: Place;
}

export interface Trip {
  id: string;
  userId: string;
  title: string;
  startDate: string;
  endDate: string;
  items: TripItem[];
  shareLink?: string;
  privacy: 'private' | 'public';
  budget?: number;
  currency?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  providerId?: string;
  type: 'hotel' | 'transport';
  referenceId?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  price: number;
  currency: string;
  startTime?: string;
  endTime?: string;
  metadata?: any;
  createdAt: string;
  updatedAt: string;
}

export interface TransportRide {
  id: string;
  bookingId: string;
  driverId?: string;
  origin: Location;
  destination: Location;
  vehicleType: string;
  fare: number;
  status: 'requested' | 'accepted' | 'ontrip' | 'completed' | 'cancelled';
  eta?: number;
  route?: any;
  currentLocation?: Location;
  createdAt: string;
  updatedAt: string;
}

export interface Media {
  id: string;
  userId: string;
  placeId?: string;
  url: string;
  caption?: string;
  type: 'photo' | 'video';
  likes: string[];
  createdAt: string;
  updatedAt: string;
  user?: Partial<User>;
  place?: Partial<Place>;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}
