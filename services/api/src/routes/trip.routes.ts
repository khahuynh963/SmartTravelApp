import { Router } from 'express';
import { authenticate } from '../middlewares/auth';
import { createTrip, getTrips, getTripById, updateTrip, shareTrip } from '../controllers/trip.controller';

const router = Router();

router.post('/', authenticate, createTrip);
router.get('/', authenticate, getTrips);
router.get('/:id', authenticate, getTripById);
router.put('/:id', authenticate, updateTrip);
router.post('/:id/share', authenticate, shareTrip);

export default router;
