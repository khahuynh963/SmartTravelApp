import { Router } from 'express';
import multer from 'multer';
import { authenticate } from '../middlewares/auth';
import { Media } from '../models/Media';
import path from 'path';

const router = Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|mp4|mov/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Invalid file type'));
  },
});

router.post('/upload', authenticate, upload.single('file'), async (req: any, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { placeId, caption } = req.body;

    const media = await Media.create({
      userId: req.user._id,
      placeId: placeId || null,
      url: `/uploads/${req.file.filename}`,
      caption,
      type: req.file.mimetype.startsWith('video') ? 'video' : 'photo',
    });

    return res.status(201).json({
      success: true,
      data: media,
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const { placeId, userId } = req.query;
    const query: any = {};

    if (placeId) query.placeId = placeId;
    if (userId) query.userId = userId;

    const media = await Media.find(query)
      .populate('userId', 'name avatar')
      .populate('placeId', 'name')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, data: media });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/like', authenticate, async (req: any, res, next) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found' });
    }

    const userId = req.user._id;
    const index = media.likes.indexOf(userId);

    if (index > -1) {
      media.likes.splice(index, 1);
    } else {
      media.likes.push(userId);
    }

    await media.save();

    return res.json({ success: true, data: media });
  } catch (error) {
    return next(error);
  }
});

export default router;
