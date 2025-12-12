import mongoose, { Schema, Document } from 'mongoose';

export interface IPlaceReview extends Document {
  userId: mongoose.Types.ObjectId;
  placeId: mongoose.Types.ObjectId;
  rating: number;
  comment?: string;
  photos: string[];
  createdAt: Date;
  updatedAt: Date;
}

const PlaceReviewSchema = new Schema<IPlaceReview>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String },
    photos: [{ type: String }],
  },
  { timestamps: true }
);

PlaceReviewSchema.index({ placeId: 1, userId: 1 });
PlaceReviewSchema.index({ placeId: 1, createdAt: -1 });

export const PlaceReview = mongoose.model<IPlaceReview>('PlaceReview', PlaceReviewSchema);
