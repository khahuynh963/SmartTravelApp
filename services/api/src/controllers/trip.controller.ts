import { Response, NextFunction } from 'express';
import { Trip } from '../models/Trip';
import { AuthRequest } from '../middlewares/auth';
import { AppError } from '../middlewares/errorHandler';
import { v4 as uuidv4 } from 'uuid';

export const createTrip = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, startDate, endDate, items, privacy, budget, currency } = req.body;

    const trip = await Trip.create({
      userId: req.user._id,
      title,
      startDate,
      endDate,
      items: items.map((item: any, index: number) => ({ ...item, order: index })),
      privacy,
      budget,
      currency,
    });

    res.status(201).json({
      success: true,
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

export const getTrips = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const trips = await Trip.find({ userId: req.user._id })
      .populate('items.placeId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: trips,
    });
  } catch (error) {
    next(error);
  }
};

export const getTripById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('items.placeId');

    if (!trip) throw new AppError('Trip not found', 404);

    if (trip.privacy === 'private' && trip.userId.toString() !== req.user._id.toString()) {
      throw new AppError('Access denied', 403);
    }

    res.json({
      success: true,
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTrip = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user._id });

    if (!trip) throw new AppError('Trip not found', 404);

    Object.assign(trip, req.body);
    await trip.save();

    res.json({
      success: true,
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

export const shareTrip = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.user._id });

    if (!trip) throw new AppError('Trip not found', 404);

    trip.shareLink = trip.shareLink || uuidv4();
    trip.privacy = 'public';
    await trip.save();

    res.json({
      success: true,
      data: {
        shareLink: `${process.env.APP_URL}/trips/shared/${trip.shareLink}`,
        trip,
      },
    });
  } catch (error) {
    next(error);
  }
};
