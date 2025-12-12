# Smart Travel API

Backend service for Smart Travel App.

## Technology Stack

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- Redis (caching, sessions)
- Socket.io (real-time features)
- JWT authentication
- Joi validation

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create `.env` file:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart_travel
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret
REFRESH_TOKEN_SECRET=your-refresh-secret
```

### Run Development Server

```bash
npm run dev
```

### Seed Database

```bash
npm run seed
```

## API Structure

```
src/
├── controllers/    # Request handlers
├── models/         # Mongoose schemas
├── routes/         # API routes
├── middlewares/    # Auth, validation, errors
├── utils/          # Helpers
├── sockets/        # Socket.io handlers
└── scripts/        # Database scripts
```

## Available Endpoints

See main [README.md](../../README.md#api-documentation) for full API documentation.

## Testing

```bash
npm run test
```

## Build

```bash
npm run build
```

## Production

```bash
npm start
```
