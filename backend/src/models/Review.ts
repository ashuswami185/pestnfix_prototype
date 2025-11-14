import { Schema, model, Document } from 'mongoose';

export interface IReview extends Document {
  order: Schema.Types.ObjectId;
  service: Schema.Types.ObjectId;
  user: Schema.Types.ObjectId;
  rating: number;
  comment?: string;
  photos?: string[];
  isVerified: boolean;
  isApproved: boolean;
  adminResponse?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    order: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String },
    photos: [{ type: String }],
    isVerified: { type: Boolean, default: true }, // Verified if from completed order
    isApproved: { type: Boolean, default: true }, // Admin can moderate
    adminResponse: { type: String },
  },
  { timestamps: true }
);

// Ensure one review per order
ReviewSchema.index({ order: 1 }, { unique: true });

export const ReviewModel = model<IReview>('Review', ReviewSchema);

