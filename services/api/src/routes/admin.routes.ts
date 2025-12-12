import { Router, Request, Response, NextFunction } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { Place } from '../models/Place';
import { Booking } from '../models/Booking';
import { User } from '../models/User';

const router = Router();

// All admin routes require admin role
router.use(authenticate, authorize('admin'));

router.get('/dashboard', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalPlaces = await Place.countDocuments({ status: 'approved' });
    const totalBookings = await Booking.countDocuments();
    const pendingPlaces = await Place.countDocuments({ status: 'pending' });

    const recentBookings = await Booking.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        stats: { totalUsers, totalPlaces, totalBookings, pendingPlaces },
        recentBookings,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/places', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status = 'pending' } = req.query;
    const places = await Place.find({ status })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: places });
  } catch (error) {
    next(error);
  }
});

router.put('/places/:id/approve', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ success: false, message: 'Place not found' });
    }

    place.status = 'approved';
    await place.save();

    return res.json({ success: true, data: place });
  } catch (error) {
    return next(error);
  }
});

router.put('/places/:id/reject', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ success: false, message: 'Place not found' });
    }

    place.status = 'rejected';
    await place.save();

    return res.json({ success: true, data: place });
  } catch (error) {
    return next(error);
  }
});

router.get('/users', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
});

export default router;
