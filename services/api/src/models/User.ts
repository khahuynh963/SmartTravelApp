import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  avatar?: string;
  phone?: string;
  role: 'user' | 'provider' | 'admin' | 'driver';
  preferences?: {
    categories?: string[];
    budget?: string;
    travelStyle?: string;
  };
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    avatar: { type: String },
    phone: { type: String },
    role: { type: String, enum: ['user', 'provider', 'admin', 'driver'], default: 'user' },
    preferences: {
      categories: [String],
      budget: String,
      travelStyle: String,
    },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 });

export const User = mongoose.model<IUser>('User', UserSchema);
