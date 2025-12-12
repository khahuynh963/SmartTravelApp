# Smart Travel App 🌍✈️

> AI-powered travel planning platform built with React, React Native, Node.js, and MongoDB

<!-- MongoDB Key: mongodb+srv://travel_123:FBs2W9IS65j1lUkC@travel.9zbgqwn.mongodb.net/?appName=Travel -->

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Contributing](#contributing)

## 🎯 Overview

Smart Travel App is a comprehensive travel planning platform that helps users discover destinations, plan trips, book accommodations and transportation, and share experiences with the community.

### Key Capabilities

- **AI-Powered Recommendations**: Get personalized destination suggestions
- **Trip Planning**: Create and manage detailed itineraries
- **Booking System**: Reserve hotels and transportation
- **Real-time Tracking**: Track rides with live driver locations
- **Social Features**: Share photos and experiences
- **Admin Dashboard**: Content moderation and analytics

## ✨ Features

### For Travelers

- 🔍 Search and discover places with ratings and reviews
- 🤖 AI-based recommendations based on preferences
- 📅 Create and organize trip itineraries
- 🏨 Hotel booking with payment processing
- 🚗 Request and track transportation (taxi/motorbike)
- 📸 Upload and share photos at locations
- ⭐ Rate and review places
- 🗺️ Interactive maps with directions

### For Service Providers

- 📊 Manage listings and availability
- 💼 Handle bookings and customer requests
- 📈 View analytics and revenue reports

### For Drivers

- 📱 Accept ride requests
- 🗺️ Navigate to pick-up/drop-off locations
- 💰 Track earnings

### For Admins

- ✅ Approve/reject place submissions
- 👥 Manage users and providers
- 📊 View platform analytics
- 🛠️ System configuration

## 🛠️ Tech Stack

### Frontend

- **Web**: React 18, TypeScript, Vite, Tailwind CSS, Zustand
- **Mobile**: React Native, Expo, TypeScript

### Backend

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Cache**: Redis
- **Real-time**: Socket.io
- **Authentication**: JWT with refresh tokens
- **File Upload**: Multer + AWS S3
- **Validation**: Joi

### DevOps

- **Containerization**: Docker, Docker Compose
- **CI/CD**: GitHub Actions
- **Testing**: Jest, Supertest
- **Linting**: ESLint, Prettier

## 📁 Project Structure

```
Smart_Travel_App/
├── apps/
│   ├── web/                    # React web application
│   │   ├── src/
│   │   │   ├── components/     # Reusable UI components
│   │   │   ├── pages/          # Page components
│   │   │   ├── stores/         # Zustand state management
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── mobile/                 # React Native mobile app
│       ├── app/                # Expo Router screens
│       ├── app.json
│       └── package.json
│
├── services/
│   └── api/                    # Backend API service
│       ├── src/
│       │   ├── controllers/    # Request handlers
│       │   ├── models/         # Mongoose models
│       │   ├── routes/         # API routes
│       │   ├── middlewares/    # Auth, validation, error handling
│       │   ├── utils/          # Helpers and utilities
│       │   ├── sockets/        # Socket.io handlers
│       │   ├── scripts/        # Seed data, migrations
│       │   ├── app.ts
│       │   └── server.ts
│       ├── Dockerfile
│       └── package.json
│
├── packages/
│   ├── types/                  # Shared TypeScript types
│   └── api-client/             # API client library
│
├── docker-compose.yml          # Multi-container orchestration
├── .github/workflows/          # CI/CD pipelines
├── package.json                # Root package (workspace)
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- MongoDB 7+
- Redis 7+
- Docker & Docker Compose (optional)
- Expo CLI (for mobile development)

### Quick Start with Docker

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Smart_Travel_App
   ```

2. **Set up environment variables**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start all services**

   ```bash
   docker-compose up -d
   ```

4. **Seed the database**

   ```bash
   docker exec smart-travel-api npm run seed
   ```

5. **Access the application**
   - Web: http://localhost:3000
   - API: http://localhost:5000
   - API Health: http://localhost:5000/health

### Manual Setup

#### 1. Install Dependencies

```bash
npm install
```

#### 2. Set up MongoDB

Start MongoDB locally or use a cloud service (MongoDB Atlas):

```bash
# Local MongoDB
mongod --dbpath=/path/to/data
```

#### 3. Set up Redis

```bash
# Local Redis
redis-server
```

#### 4. Configure Environment Variables

Create `.env` file in the root:

```env
# Backend
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart_travel
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
REFRESH_TOKEN_SECRET=your-refresh-secret

# Google Maps
GOOGLE_MAPS_API_KEY=your-api-key

# AWS S3 (optional)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
S3_BUCKET_NAME=your-bucket
```

#### 5. Start Development Servers

```bash
# Start backend API
npm run dev:api

# In another terminal, start web app
npm run dev:web

# In another terminal, start mobile app
npm run dev:mobile
```

#### 6. Seed Database

```bash
cd services/api
npm run seed
```

### Default Credentials

After seeding, use these credentials:

- **Admin**: admin@smarttravel.com / admin123
- **User**: john@example.com / user123
- **Driver**: driver@example.com / user123

## 💻 Development

### Available Scripts

```bash
# Root level
npm run dev              # Start all services concurrently
npm run dev:api          # Start backend API only
npm run dev:web          # Start web app only
npm run dev:mobile       # Start mobile app only
npm run build            # Build all packages
npm run lint             # Lint all code
npm run format           # Format code with Prettier
npm run test             # Run all tests

# Docker
npm run docker:up        # Start Docker containers
npm run docker:down      # Stop Docker containers
npm run docker:build     # Build Docker images
```

### API Development

The API runs on **http://localhost:5000** with hot-reload enabled.

#### Adding a New Endpoint

1. Create model in `services/api/src/models/`
2. Create controller in `services/api/src/controllers/`
3. Add route in `services/api/src/routes/`
4. Update API client in `packages/api-client/src/index.ts`

### Web Development

The web app runs on **http://localhost:3000** with hot-reload.

#### Adding a New Page

1. Create component in `apps/web/src/pages/`
2. Add route in `apps/web/src/App.tsx`
3. Update navigation in `apps/web/src/components/Layout.tsx`

### Mobile Development

```bash
# Start Expo
npm run dev:mobile

# Run on specific platform
cd apps/mobile
npx expo start --android
npx expo start --ios
npx expo start --web
```

## 📦 Deployment

### Using Docker Compose

```bash
# Build and start production containers
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

### Manual Deployment

#### Backend API

```bash
cd services/api
npm run build
NODE_ENV=production node dist/server.js
```

#### Web App

```bash
cd apps/web
npm run build
# Serve the dist/ folder with nginx or hosting service
```

### Environment Variables for Production

Make sure to set secure values for:

- `JWT_SECRET`
- `REFRESH_TOKEN_SECRET`
- `MONGODB_URI` (MongoDB Atlas or managed instance)
- `REDIS_URL`
- `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api/v1
```

### Authentication

All protected endpoints require JWT token in header:

```
Authorization: Bearer <access_token>
```

### Key Endpoints

#### Authentication

```http
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
```

#### Places

```http
GET    /api/v1/places
GET    /api/v1/places/:id
POST   /api/v1/places
POST   /api/v1/places/:id/reviews
```

#### Recommendations

```http
GET    /api/v1/recommendations?lat=&lng=&limit=10
```

#### Trips

```http
POST   /api/v1/trips
GET    /api/v1/trips
GET    /api/v1/trips/:id
PUT    /api/v1/trips/:id
POST   /api/v1/trips/:id/share
```

#### Bookings

```http
POST   /api/v1/bookings/hotel
GET    /api/v1/bookings
GET    /api/v1/bookings/:id
```

#### Transport

```http
POST   /api/v1/transport/request
POST   /api/v1/transport/:id/accept
PUT    /api/v1/transport/:id/status
```

#### Media

```http
POST   /api/v1/media/upload
GET    /api/v1/media
POST   /api/v1/media/:id/like
```

#### Admin

```http
GET    /api/v1/admin/dashboard
GET    /api/v1/admin/places?status=pending
PUT    /api/v1/admin/places/:id/approve
PUT    /api/v1/admin/places/:id/reject
```

### WebSocket Events

Connect to: `http://localhost:5000`

```javascript
// Join as driver
socket.emit('join-as-driver', { driverId });

// Join ride room (for riders)
socket.emit('join-ride', rideId);

// Listen for ride updates
socket.on('ride-accepted', (data) => { ... });
socket.on('ride-status-updated', (data) => { ... });
socket.on('driver-location', (location) => { ... });
```

## 🧪 Testing

### Run Tests

```bash
# All tests
npm run test

# API tests only
cd services/api
npm run test

# Web tests only
cd apps/web
npm run test
```

### Test Coverage

```bash
npm run test:coverage
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Team

- **Project Manager**: [Your Name]
- **Tech Lead**: [Your Name]
- **Contributors**: See [CONTRIBUTORS.md](CONTRIBUTORS.md)

## 📞 Support

For support, email support@smarttravel.com or join our Slack channel.

## 🙏 Acknowledgments

- OpenStreetMap for map data
- Google Maps API
- MongoDB Atlas
- All open-source contributors

---

Made with ❤️ by the Smart Travel Team
