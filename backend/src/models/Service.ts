import mongoose, { Schema } from 'mongoose';

export interface IService {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  duration: string;
  features: string[];
  category: 'pest-control' | 'waterproofing' | 'cleaning' | 'maintenance';
  image?: string;
  active: boolean;
}

const ServiceSchema = new Schema<IService>({
  slug: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  shortDescription: { type: String, required: true },
  fullDescription: { type: String, required: true },
  price: { type: Number, required: true, index: true },
  duration: { type: String, required: true },
  features: [{ type: String }],
  category: { 
    type: String, 
    enum: ['pest-control', 'waterproofing', 'cleaning', 'maintenance'],
    required: true,
    index: true
  },
  image: { type: String },
  active: { type: Boolean, default: true, index: true },
}, { timestamps: true });

// Compound indexes for better query performance
ServiceSchema.index({ active: 1, category: 1 });
ServiceSchema.index({ active: 1, price: 1 });

export const ServiceModel = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

