import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  userId: mongoose.Types.ObjectId;
  providerId?: mongoose.Types.ObjectId;
  type: 'hotel' | 'transport';
  referenceId?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  price: number;
  currency: string;
  startTime?: Date;
  endTime?: Date;
  metadata?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    providerId: { type: Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, enum: ['hotel', 'transport'], required: true },
    referenceId: { type: String },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    price: { type: Number, required: true },
    currency: { type: String, default: 'VND' },
    startTime: Date,
    endTime: Date,
    metadata: Schema.Types.Mixed,
  },
  { timestamps: true }
);

BookingSchema.index({ userId: 1, createdAt: -1 });
BookingSchema.index({ providerId: 1, status: 1 });
BookingSchema.index({ type: 1, status: 1 });

export const Booking = mongoose.model<IBooking>('Booking', BookingSchema);
