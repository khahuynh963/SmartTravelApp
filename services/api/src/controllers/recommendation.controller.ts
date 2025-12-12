import { Response, NextFunction } from 'express';
import { Place } from '../models/Place';
import { PlaceReview } from '../models/PlaceReview';
import { AuthRequest } from '../middlewares/auth';

export const getRecommendations = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lat, lng, limit = 10 } = req.query;
    const userId = req.user._id;

    // Simple recommendation algorithm
    // 1. Get user's review history
    const userReviews = await PlaceReview.find({ userId }).populate('placeId');
    const likedCategories = userReviews
      .filter((r) => r.rating >= 4)
      .map((r: any) => r.placeId?.category)
      .filter(Boolean);

    // 2. Get nearby places matching user preferences
    const query: any = { status: 'approved' };
    if (likedCategories.length > 0) {
      query.category = { $in: likedCategories };
    }

    let recommendations;
    if (lat && lng) {
      recommendations = await Place.aggregate([
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
            distanceField: 'distance',
            maxDistance: 30000, // 30km
            query,
            spherical: true,
          },
        },
        { $match: { avgRating: { $gte: 4 } } },
        { $limit: Number(limit) },
      ]);
    } else {
      recommendations = await Place.find(query)
        .sort({ avgRating: -1, totalReviews: -1 })
        .limit(Number(limit));
    }

    // Add reasoning
    const enrichedRecommendations = recommendations.map((place) => ({
      ...place,
      reason: generateReason(place, likedCategories),
    }));

    res.json({
      success: true,
      data: enrichedRecommendations,
    });
  } catch (error) {
    next(error);
  }
};

function generateReason(place: any, likedCategories: string[]): string {
  const reasons = [];

  if (place.avgRating >= 4.5) {
    reasons.push('Highly rated by travelers');
  }

  if (likedCategories.includes(place.category)) {
    reasons.push(`Matches your interest in ${place.category}`);
  }

  if (place.totalReviews > 50) {
    reasons.push('Popular destination');
  }

  return reasons.join(' • ') || 'Recommended for you';
}
