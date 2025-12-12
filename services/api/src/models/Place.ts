import mongoose, { Schema, Document } from 'mongoose';

export interface IPlace extends Document {
  name: string;
  slug: string;
  description?: string;
  category: string;
  location: {
    type: string;
    coordinates: [number, number]; // [lng, lat]
    address?: string;
    city?: string;
    country?: string;
  };
  avgRating: number;
  totalReviews: number;
  photos: string[];
  tags: string[];
  createdBy?: mongoose.Types.ObjectId;
  status: 'pending' | 'approved' | 'rejected';
  metadata?: {
    openingHours?: string;
    phone?: string;
    website?: string;
    priceRange?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PlaceSchema = new Schema<IPlace>(
  {
    name: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    category: { type: String, required: true, index: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
      address: String,
      city: String,
      country: String,
    },
    avgRating: { type: Number, default: 0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    photos: [{ type: String }],
    tags: [{ type: String }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    metadata: {
      openingHours: String,
      phone: String,
      website: String,
      priceRange: String,
    },
  },
  { timestamps: true }
);

PlaceSchema.index({ location: '2dsphere' });
PlaceSchema.index({ status: 1, category: 1 });
PlaceSchema.index({ avgRating: -1 });

export const Place = mongoose.model<IPlace>('Place', PlaceSchema);
