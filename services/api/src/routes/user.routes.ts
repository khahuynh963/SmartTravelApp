import { Router } from 'express';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.get('/profile', authenticate, (req: any, res) => {
  res.json({ success: true, data: req.user });
});

router.put('/profile', authenticate, async (req: any, res, next) => {
  try {
    const { name, phone, preferences } = req.body;
    const user = req.user;
    
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (preferences) user.preferences = preferences;
    
    await user.save();
    
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

export default router;
