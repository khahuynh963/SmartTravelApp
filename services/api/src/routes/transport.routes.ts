import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { requestTransport, acceptRide, updateRideStatus } from '../controllers/transport.controller';

const router = Router();

router.post('/request', authenticate, requestTransport);
router.post('/:id/accept', authenticate, authorize('driver'), acceptRide);
router.put('/:id/status', authenticate, authorize('driver'), updateRideStatus);

export default router;
