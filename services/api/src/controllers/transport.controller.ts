import { Response, NextFunction } from 'express';
import { Booking } from '../models/Booking';
import { TransportRide } from '../models/TransportRide';
import { AuthRequest } from '../middlewares/auth';
import { AppError } from '../middlewares/errorHandler';

export const requestTransport = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { origin, destination, vehicleType } = req.body;

    // Mock fare calculation
    const distance = calculateDistance(origin.coordinates, destination.coordinates);
    const fareRate = vehicleType === 'car' ? 15000 : 8000; // VND per km
    const estimatedFare = distance * fareRate;

    const booking = await Booking.create({
      userId: req.user._id,
      type: 'transport',
      price: estimatedFare,
      currency: 'VND',
      status: 'pending',
    });

    const ride = await TransportRide.create({
      bookingId: booking._id,
      origin,
      destination,
      vehicleType,
      fare: estimatedFare,
      status: 'requested',
    });

    // Emit to nearby drivers via socket
    const io = req.app.get('io');
    io.to('drivers').emit('new-ride-request', {
      rideId: ride._id,
      origin,
      destination,
      fare: estimatedFare,
    });

    res.status(201).json({
      success: true,
      data: {
        bookingId: booking._id,
        rideId: ride._id,
        status: ride.status,
        estimatedFare,
        currency: 'VND',
      },
    });
  } catch (error) {
    next(error);
  }
};

export const acceptRide = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const ride = await TransportRide.findById(req.params.id);
    if (!ride) throw new AppError('Ride not found', 404);

    if (ride.status !== 'requested') {
      throw new AppError('Ride is not available', 400);
    }

    ride.driverId = req.user._id;
    ride.status = 'accepted';
    await ride.save();

    const booking = await Booking.findById(ride.bookingId);
    if (booking) {
      booking.status = 'confirmed';
      booking.providerId = req.user._id;
      await booking.save();
    }

    // Notify rider
    const io = req.app.get('io');
    io.to(ride.bookingId.toString()).emit('ride-accepted', {
      rideId: ride._id,
      driver: {
        id: req.user._id,
        name: req.user.name,
        phone: req.user.phone,
      },
    });

    res.json({
      success: true,
      data: ride,
    });
  } catch (error) {
    next(error);
  }
};

export const updateRideStatus = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { status, currentLocation } = req.body;
    const ride = await TransportRide.findOne({
      _id: req.params.id,
      driverId: req.user._id,
    });

    if (!ride) throw new AppError('Ride not found', 404);

    ride.status = status;
    if (currentLocation) ride.currentLocation = currentLocation;
    await ride.save();

    if (status === 'completed') {
      const booking = await Booking.findById(ride.bookingId);
      if (booking) {
        booking.status = 'completed';
        await booking.save();
      }
    }

    // Notify rider
    const io = req.app.get('io');
    io.to(ride.bookingId.toString()).emit('ride-status-updated', {
      rideId: ride._id,
      status,
      currentLocation,
    });

    res.json({
      success: true,
      data: ride,
    });
  } catch (error) {
    next(error);
  }
};

// Helper function
function calculateDistance(coord1: number[], coord2: number[]): number {
  const [lon1, lat1] = coord1;
  const [lon2, lat2] = coord2;
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
