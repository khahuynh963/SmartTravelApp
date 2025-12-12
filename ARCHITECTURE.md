# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENTS                              │
├───────────────────┬─────────────────┬──────────────────────┤
│   Web Browser     │  Mobile App     │   Admin Portal       │
│   (React + Vite)  │  (React Native) │   (React)            │
└─────────┬─────────┴────────┬────────┴──────────┬───────────┘
          │                  │                    │
          └──────────────────┼────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   API Gateway   │
                    │  (Express.js)   │
                    └────────┬────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
┌─────────▼─────────┐ ┌──────▼──────┐ ┌────────▼────────┐
│  Auth Service     │ │  Business   │ │  Socket.io      │
│  (JWT)            │ │  Logic      │ │  (Real-time)    │
└─────────┬─────────┘ └──────┬──────┘ └────────┬────────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
┌─────────▼─────────┐ ┌──────▼──────┐ ┌────────▼────────┐
│    MongoDB        │ │    Redis    │ │   AWS S3        │
│  (Primary DB)     │ │  (Cache)    │ │  (Storage)      │
└───────────────────┘ └─────────────┘ └─────────────────┘
```

## Tech Stack

### Frontend
- **Web**: React 18 + TypeScript + Vite + Tailwind CSS
- **Mobile**: React Native + Expo + TypeScript
- **State Management**: Zustand
- **Routing**: React Router (Web), Expo Router (Mobile)
- **API Client**: Axios with custom wrapper
- **Real-time**: Socket.io Client

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **API Style**: RESTful + WebSockets
- **Authentication**: JWT (Access + Refresh tokens)
- **Validation**: Joi
- **Logging**: Winston
- **Error Handling**: Centralized middleware

### Database & Cache
- **Primary DB**: MongoDB (with Mongoose ODM)
- **Cache**: Redis (sessions, rate limiting)
- **Search**: MongoDB text indexes (optionally Elasticsearch)

### Storage
- **Media Files**: AWS S3 (or compatible service)
- **Local Development**: Local file system

### DevOps
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Deployment**: Docker containers (can deploy to AWS ECS, Heroku, DigitalOcean)

## Data Flow

### 1. User Authentication Flow

```
User → Web/Mobile → API → Validate Credentials → MongoDB
                                ↓
                         Generate JWT Tokens
                                ↓
                    Store Refresh Token in Redis
                                ↓
                    Return Access + Refresh Tokens
                                ↓
                   Client stores tokens securely
```

### 2. Place Search Flow

```
User → Enter search query → API
                            ↓
                   Check Redis cache
                            ↓
                    Cache hit? Return
                            ↓
                    Cache miss? Query MongoDB
                            ↓
                    Apply geospatial filters
                            ↓
                   Return results + Cache in Redis
```

### 3. Real-time Ride Tracking Flow

```
User requests ride → API creates booking
                            ↓
              Emit Socket event to drivers
                            ↓
           Driver accepts → Update booking status
                            ↓
          Emit to user via Socket.io room
                            ↓
      Driver sends location updates (every 3s)
                            ↓
          Broadcast to user in same room
```

### 4. Recommendation Engine Flow

```
User profile + History → Recommendation Service
                            ↓
                  Analyze user preferences
                            ↓
              Query places by category + rating
                            ↓
            Apply geospatial proximity filter
                            ↓
          Rank results (score = rating × distance)
                            ↓
              Return top N recommendations
```

## Database Schema

### Collections

#### users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user|provider|admin|driver),
  avatar: String,
  phone: String,
  preferences: {
    categories: [String],
    budget: String,
    travelStyle: String
  },
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### places
```javascript
{
  _id: ObjectId,
  name: String,
  slug: String (unique),
  description: String,
  category: String,
  location: {
    type: "Point",
    coordinates: [Number, Number], // [lng, lat]
    address: String,
    city: String,
    country: String
  },
  avgRating: Number,
  totalReviews: Number,
  photos: [String],
  tags: [String],
  createdBy: ObjectId (ref: User),
  status: String (pending|approved|rejected),
  metadata: Object,
  createdAt: Date,
  updatedAt: Date
}

Indexes:
- location: 2dsphere
- status, category
- avgRating (descending)
```

#### trips
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  startDate: Date,
  endDate: Date,
  items: [{
    placeId: ObjectId (ref: Place),
    date: Date,
    startTime: String,
    endTime: String,
    note: String,
    order: Number
  }],
  shareLink: String (unique),
  privacy: String (private|public),
  budget: Number,
  currency: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### bookings
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  providerId: ObjectId (ref: User),
  type: String (hotel|transport),
  referenceId: String,
  status: String (pending|confirmed|cancelled|completed),
  price: Number,
  currency: String,
  startTime: Date,
  endTime: Date,
  metadata: Object,
  createdAt: Date,
  updatedAt: Date
}
```

#### transport_rides
```javascript
{
  _id: ObjectId,
  bookingId: ObjectId (ref: Booking),
  driverId: ObjectId (ref: User),
  origin: {
    type: "Point",
    coordinates: [Number, Number],
    address: String
  },
  destination: {
    type: "Point",
    coordinates: [Number, Number],
    address: String
  },
  vehicleType: String,
  fare: Number,
  status: String (requested|accepted|ontrip|completed|cancelled),
  eta: Number,
  route: Object,
  currentLocation: {
    type: "Point",
    coordinates: [Number, Number]
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Security Measures

### Authentication
- Passwords hashed with bcrypt (12 rounds)
- JWT access tokens (15min expiry)
- Refresh tokens (7 days, stored in Redis)
- HTTP-only cookies (web) / Secure storage (mobile)

### Authorization
- Role-based access control (RBAC)
- Middleware checks user permissions
- Resource ownership validation

### API Security
- Rate limiting (100 req/15min per IP)
- Helmet.js security headers
- CORS configuration
- Input validation with Joi
- SQL injection prevention (parameterized queries)
- XSS protection (sanitization)

### Data Protection
- Environment variables for secrets
- Encrypted sensitive data at rest
- HTTPS enforcement in production
- File upload validation

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- Session data in Redis (shared cache)
- Load balancer friendly

### Caching Strategy
- Redis for frequently accessed data
- TTL-based cache invalidation
- Cache warming for popular queries

### Database Optimization
- Indexes on frequently queried fields
- Geospatial indexes for location queries
- Connection pooling
- Read replicas (future)

### Microservices (Future)
- Separate recommendation engine
- Dedicated notification service
- Payment processing service
- Analytics service

## Monitoring & Logging

### Logging
- Winston logger with multiple transports
- Structured JSON logs
- Log levels: error, warn, info, debug
- Separate error log file

### Monitoring (Recommended)
- Application metrics (response time, error rate)
- Database performance
- Redis cache hit rate
- API endpoint usage
- Real-time active users

### Error Tracking
- Centralized error handler
- Stack traces in development
- Error reporting service (Sentry, etc.)

## Deployment Architecture

### Development
```
Developer Machine
├── MongoDB (local)
├── Redis (local)
├── API (localhost:5000)
└── Web (localhost:3000)
```

### Production
```
Cloud Provider (AWS/GCP/Azure)
├── Load Balancer
├── API Containers (multiple instances)
├── MongoDB Atlas (managed)
├── Redis Cloud (managed)
├── S3/Cloud Storage
└── CDN (for static assets)
```

## Future Enhancements

1. **Performance**
   - Implement Elasticsearch for advanced search
   - Add CDN for static assets
   - Optimize images (lazy loading, WebP)

2. **Features**
   - Multi-language support (i18n)
   - Offline mode (mobile)
   - Push notifications
   - In-app chat
   - Payment gateway integration

3. **Architecture**
   - Microservices architecture
   - Event-driven architecture (message queues)
   - GraphQL API option
   - Server-side rendering (SSR)

4. **DevOps**
   - Kubernetes orchestration
   - Auto-scaling
   - Blue-green deployments
   - Comprehensive monitoring dashboard
