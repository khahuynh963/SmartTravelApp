import mongoose, { Schema, Document } from 'mongoose';

export interface ITransportRide extends Document {
  bookingId: mongoose.Types.ObjectId;
  driverId?: mongoose.Types.ObjectId;
  origin: {
    type: string;
    coordinates: [number, number];
    address: string;
  };
  destination: {
    type: string;
    coordinates: [number, number];
    address: string;
  };
  vehicleType: string;
  fare: number;
  status: 'requested' | 'accepted' | 'ontrip' | 'completed' | 'cancelled';
  eta?: number;
  route?: any;
  currentLocation?: {
    type: string;
    coordinates: [number, number];
  };
  createdAt: Date;
  updatedAt: Date;
}

const TransportRideSchema = new Schema<ITransportRide>(
  {
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    driverId: { type: Schema.Types.ObjectId, ref: 'User' },
    origin: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
      address: { type: String, required: true },
    },
    destination: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
      address: { type: String, required: true },
    },
    vehicleType: { type: String, required: true },
    fare: { type: Number, required: true },
    status: {
      type: String,
      enum: ['requested', 'accepted', 'ontrip', 'completed', 'cancelled'],
      default: 'requested',
    },
    eta: Number,
    route: Schema.Types.Mixed,
    currentLocation: {
      type: { type: String, enum: ['Point'] },
      coordinates: [Number],
    },
  },
  { timestamps: true }
);

TransportRideSchema.index({ origin: '2dsphere' });
TransportRideSchema.index({ destination: '2dsphere' });
TransportRideSchema.index({ status: 1, driverId: 1 });

export const TransportRide = mongoose.model<ITransportRide>('TransportRide', TransportRideSchema);
