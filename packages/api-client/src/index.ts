import axios, { AxiosInstance } from 'axios';
import {
  ApiResponse,
  LoginResponse,
  User,
  Place,
  PlaceReview,
  Trip,
  Booking,
  TransportRide,
  Media,
} from '@smart-travel/types';

export class ApiClient {
  private client: AxiosInstance;
  private accessToken?: string;

  constructor(baseURL?: string) {
    // Support both Vite (import.meta.env) and CRA (process.env)
    const defaultBaseURL =
      typeof window !== 'undefined'
        ? (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api/v1'
        : 'http://localhost:5000/api/v1';

    this.client = axios.create({
      baseURL: baseURL || defaultBaseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      if (this.accessToken) {
        config.headers.Authorization = `Bearer ${this.accessToken}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401 && error.config && !error.config.__isRetryRequest) {
          // Try to refresh token
          const refreshToken = localStorage.getItem('refreshToken');
          if (refreshToken) {
            try {
              const { data } = await this.client.post('/auth/refresh', { refreshToken });
              this.setToken(data.data.accessToken);
              localStorage.setItem('accessToken', data.data.accessToken);
              localStorage.setItem('refreshToken', data.data.refreshToken);

              error.config.__isRetryRequest = true;
              error.config.headers.Authorization = `Bearer ${data.data.accessToken}`;
              return this.client(error.config);
            } catch (refreshError) {
              this.clearToken();
              window.location.href = '/login';
            }
          }
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.accessToken = token;
  }

  clearToken() {
    this.accessToken = undefined;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  // Auth
  async register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role?: string;
  }): Promise<ApiResponse<LoginResponse>> {
    const response = await this.client.post('/auth/register', data);
    return response.data;
  }

  async login(email: string, password: string): Promise<ApiResponse<LoginResponse>> {
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  // Places
  async getPlaces(params?: {
    lat?: number;
    lng?: number;
    q?: string;
    category?: string;
    rating_min?: number;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<Place[]>> {
    const response = await this.client.get('/places', { params });
    return response.data;
  }

  async getPlaceById(id: string): Promise<ApiResponse<Place & { reviews: PlaceReview[] }>> {
    const response = await this.client.get(`/places/${id}`);
    return response.data;
  }

  async createPlace(data: Partial<Place>): Promise<ApiResponse<Place>> {
    const response = await this.client.post('/places', data);
    return response.data;
  }

  async createReview(
    placeId: string,
    data: { rating: number; comment?: string; photos?: string[] }
  ): Promise<ApiResponse<PlaceReview>> {
    const response = await this.client.post(`/places/${placeId}/reviews`, data);
    return response.data;
  }

  // Recommendations
  async getRecommendations(params?: {
    lat?: number;
    lng?: number;
    limit?: number;
  }): Promise<ApiResponse<Place[]>> {
    const response = await this.client.get('/recommendations', { params });
    return response.data;
  }

  // Trips
  async createTrip(data: Partial<Trip>): Promise<ApiResponse<Trip>> {
    const response = await this.client.post('/trips', data);
    return response.data;
  }

  async getTrips(): Promise<ApiResponse<Trip[]>> {
    const response = await this.client.get('/trips');
    return response.data;
  }

  async getTripById(id: string): Promise<ApiResponse<Trip>> {
    const response = await this.client.get(`/trips/${id}`);
    return response.data;
  }

  async updateTrip(id: string, data: Partial<Trip>): Promise<ApiResponse<Trip>> {
    const response = await this.client.put(`/trips/${id}`, data);
    return response.data;
  }

  async shareTrip(id: string): Promise<ApiResponse<{ shareLink: string; trip: Trip }>> {
    const response = await this.client.post(`/trips/${id}/share`);
    return response.data;
  }

  // Bookings
  async createHotelBooking(data: {
    hotelPlaceId: string;
    roomType: string;
    checkin: string;
    checkout: string;
    guests: number;
    paymentMethod: string;
  }): Promise<ApiResponse<Booking>> {
    const response = await this.client.post('/bookings/hotel', data);
    return response.data;
  }

  async getBookings(): Promise<ApiResponse<Booking[]>> {
    const response = await this.client.get('/bookings');
    return response.data;
  }

  async getBookingById(id: string): Promise<ApiResponse<Booking>> {
    const response = await this.client.get(`/bookings/${id}`);
    return response.data;
  }

  // Transport
  async requestTransport(data: {
    origin: { coordinates: [number, number]; address: string };
    destination: { coordinates: [number, number]; address: string };
    vehicleType: string;
  }): Promise<
    ApiResponse<{
      bookingId: string;
      rideId: string;
      status: string;
      estimatedFare: number;
      currency: string;
    }>
  > {
    const response = await this.client.post('/transport/request', data);
    return response.data;
  }

  async acceptRide(rideId: string): Promise<ApiResponse<TransportRide>> {
    const response = await this.client.post(`/transport/${rideId}/accept`);
    return response.data;
  }

  async updateRideStatus(
    rideId: string,
    data: { status: string; currentLocation?: any }
  ): Promise<ApiResponse<TransportRide>> {
    const response = await this.client.put(`/transport/${rideId}/status`, data);
    return response.data;
  }

  // Media
  async uploadMedia(file: File, placeId?: string, caption?: string): Promise<ApiResponse<Media>> {
    const formData = new FormData();
    formData.append('file', file);
    if (placeId) formData.append('placeId', placeId);
    if (caption) formData.append('caption', caption);

    const response = await this.client.post('/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  }

  async getMedia(params?: { placeId?: string; userId?: string }): Promise<ApiResponse<Media[]>> {
    const response = await this.client.get('/media', { params });
    return response.data;
  }

  async likeMedia(mediaId: string): Promise<ApiResponse<Media>> {
    const response = await this.client.post(`/media/${mediaId}/like`);
    return response.data;
  }

  // User
  async getProfile(): Promise<ApiResponse<User>> {
    const response = await this.client.get('/users/profile');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    const response = await this.client.put('/users/profile', data);
    return response.data;
  }

  // Admin
  async getAdminDashboard(): Promise<ApiResponse<any>> {
    const response = await this.client.get('/admin/dashboard');
    return response.data;
  }

  async getPendingPlaces(): Promise<ApiResponse<Place[]>> {
    const response = await this.client.get('/admin/places?status=pending');
    return response.data;
  }

  async approvePlace(placeId: string): Promise<ApiResponse<Place>> {
    const response = await this.client.put(`/admin/places/${placeId}/approve`);
    return response.data;
  }

  async rejectPlace(placeId: string): Promise<ApiResponse<Place>> {
    const response = await this.client.put(`/admin/places/${placeId}/reject`);
    return response.data;
  }
}

export default ApiClient;
