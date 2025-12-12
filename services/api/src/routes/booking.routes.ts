import { Router, Response, NextFunction } from 'express';
import { authenticate, AuthRequest } from '../middlewares/auth';
import { Booking } from '../models/Booking';

const router = Router();

router.post('/hotel', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { hotelPlaceId, roomType, checkin, checkout, guests, paymentMethod } = req.body;

    const booking = await Booking.create({
      userId: req.user._id,
      type: 'hotel',
      referenceId: `${hotelPlaceId}_${roomType}`,
      price: 1000000, // Mock price
      currency: 'VND',
      startTime: checkin,
      endTime: checkout,
      metadata: { roomType, guests, paymentMethod },
      status: 'confirmed',
    });

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    return res.json({ success: true, data: booking });
  } catch (error) {
    return next(error);
  }
});

export default router;
