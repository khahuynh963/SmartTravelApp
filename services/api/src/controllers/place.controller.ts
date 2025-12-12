import { Response, NextFunction } from 'express';
import { Place } from '../models/Place';
import { PlaceReview } from '../models/PlaceReview';
import { AuthRequest } from '../middlewares/auth';
import { AppError } from '../middlewares/errorHandler';

export const getPlaces = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const {
      lat,
      lng,
      q,
      category,
      rating_min,
      page = 1,
      limit = 20,
      maxDistance = 50000, // 50km
    } = req.query;

    const query: any = { status: 'approved' };

    if (category) query.category = category;
    if (rating_min) query.avgRating = { $gte: Number(rating_min) };
    if (q) query.$text = { $search: q as string };

    let places;
    if (lat && lng) {
      places = await Place.aggregate([
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
            distanceField: 'distance',
            maxDistance: Number(maxDistance),
            query,
            spherical: true,
          },
        },
        { $skip: (Number(page) - 1) * Number(limit) },
        { $limit: Number(limit) },
      ]);
    } else {
      places = await Place.find(query)
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .sort({ avgRating: -1 });
    }

    const total = await Place.countDocuments(query);

    res.json({
      success: true,
      data: places,
      meta: { page: Number(page), limit: Number(limit), total },
    });
  } catch (error) {
    next(error);
  }
};

export const getPlaceById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) throw new AppError('Place not found', 404);

    const reviews = await PlaceReview.find({ placeId: place._id })
      .populate('userId', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: { ...place.toObject(), reviews },
    });
  } catch (error) {
    next(error);
  }
};

export const createPlace = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, description, category, location, photos, tags, metadata } = req.body;

    const slug = name.toLowerCase().replace(/\s+/g, '-');

    const place = await Place.create({
      name,
      slug,
      description,
      category,
      location,
      photos,
      tags,
      metadata,
      createdBy: req.user._id,
      status: req.user.role === 'admin' ? 'approved' : 'pending',
    });

    res.status(201).json({
      success: true,
      data: place,
    });
  } catch (error) {
    next(error);
  }
};

export const createReview = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { rating, comment, photos } = req.body;
    const placeId = req.params.id;

    const place = await Place.findById(placeId);
    if (!place) throw new AppError('Place not found', 404);

    const existingReview = await PlaceReview.findOne({
      userId: req.user._id,
      placeId,
    });

    if (existingReview) {
      throw new AppError('You have already reviewed this place', 400);
    }

    const review = await PlaceReview.create({
      userId: req.user._id,
      placeId,
      rating,
      comment,
      photos,
    });

    // Update place rating
    const reviews = await PlaceReview.find({ placeId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    place.avgRating = avgRating;
    place.totalReviews = reviews.length;
    await place.save();

    res.status(201).json({
      success: true,
      data: review,
    });
  } catch (error) {
    next(error);
  }
};
