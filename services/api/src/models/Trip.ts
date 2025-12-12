import mongoose, { Schema, Document } from 'mongoose';

export interface ITripItem {
  placeId: mongoose.Types.ObjectId;
  date?: Date;
  startTime?: string;
  endTime?: string;
  note?: string;
  order: number;
}

export interface ITrip extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  startDate: Date;
  endDate: Date;
  items: ITripItem[];
  shareLink?: string;
  privacy: 'private' | 'public';
  budget?: number;
  currency?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TripSchema = new Schema<ITrip>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    items: [
      {
        placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
        date: Date,
        startTime: String,
        endTime: String,
        note: String,
        order: { type: Number, required: true },
      },
    ],
    shareLink: { type: String, unique: true, sparse: true },
    privacy: { type: String, enum: ['private', 'public'], default: 'private' },
    budget: Number,
    currency: { type: String, default: 'VND' },
  },
  { timestamps: true }
);

TripSchema.index({ userId: 1, createdAt: -1 });
TripSchema.index({ shareLink: 1 });

export const Trip = mongoose.model<ITrip>('Trip', TripSchema);
