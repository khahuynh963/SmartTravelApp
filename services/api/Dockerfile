# Backend API Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY services/api/package*.json ./services/api/
COPY packages/types/package*.json ./packages/types/
COPY packages/api-client/package*.json ./packages/api-client/

# Install dependencies
RUN npm ci

# Copy source code
COPY tsconfig.json ./
COPY services/api ./services/api
COPY packages ./packages

# Build
WORKDIR /app/services/api
RUN npm run build

# Production image
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/services/api/package*.json ./services/api/

# Install production dependencies only
RUN npm ci --production

# Copy built files
COPY --from=builder /app/services/api/dist ./services/api/dist

# Create uploads directory
RUN mkdir -p /app/uploads && mkdir -p /app/logs

WORKDIR /app/services/api

EXPOSE 5000

CMD ["node", "dist/server.js"]
