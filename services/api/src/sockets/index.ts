import { Server } from 'socket.io';
import logger from '../utils/logger';

export const setupSocketHandlers = (io: Server) => {
  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id}`);

    // Join as driver
    socket.on('join-as-driver', (_data) => {
      socket.join('drivers');
      logger.info(`Driver joined: ${socket.id}`);
    });

    // Join ride room (for riders)
    socket.on('join-ride', (rideId) => {
      socket.join(rideId);
      logger.info(`User joined ride: ${rideId}`);
    });

    // Driver location update
    socket.on('driver-location-update', (data) => {
      const { rideId, location } = data;
      io.to(rideId).emit('driver-location', location);
    });

    // Chat messages
    socket.on('send-message', (data) => {
      const { room, message } = data;
      io.to(room).emit('new-message', message);
    });

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`);
    });
  });
};
