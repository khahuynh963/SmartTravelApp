import mongoose, { Schema, Document } from 'mongoose';

export interface IMedia extends Document {
  userId: mongoose.Types.ObjectId;
  placeId?: mongoose.Types.ObjectId;
  url: string;
  caption?: string;
  type: 'photo' | 'video';
  likes: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    placeId: { type: Schema.Types.ObjectId, ref: 'Place' },
    url: { type: String, required: true },
    caption: { type: String },
    type: { type: String, enum: ['photo', 'video'], default: 'photo' },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

MediaSchema.index({ userId: 1, createdAt: -1 });
MediaSchema.index({ placeId: 1, createdAt: -1 });

export const Media = mongoose.model<IMedia>('Media', MediaSchema);
