import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { getPlaces, getPlaceById, createPlace, createReview } from '../controllers/place.controller';

const router = Router();

router.get('/', getPlaces);
router.get('/:id', getPlaceById);
router.post('/', authenticate, authorize('provider', 'admin'), createPlace);
router.post('/:id/reviews', authenticate, createReview);

export default router;
