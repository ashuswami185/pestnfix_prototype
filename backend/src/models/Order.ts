import mongoose, { Schema } from 'mongoose';

export interface IOrder {
  orderNumber: string;
  userId?: string;
  serviceId: string;
  serviceName: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  message?: string;
  bookingDate?: Date;
  bookingTimeSlot?: string;
  assignedTechnician?: string;
  amount: number;
  originalAmount?: number;
  discountAmount?: number;
  promoCode?: string;
  paymentMethod: 'online' | 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'cod';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  orderStatus: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  completedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
}

const OrderSchema = new Schema<IOrder>({
  orderNumber: { type: String, required: true, unique: true, index: true },
  userId: { type: String, index: true },
  serviceId: { type: String, required: true, index: true },
  serviceName: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, index: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  message: { type: String },
  bookingDate: { type: Date },
  bookingTimeSlot: { type: String },
  assignedTechnician: { type: String },
  amount: { type: Number, required: true },
  originalAmount: { type: Number },
  discountAmount: { type: Number, default: 0 },
  promoCode: { type: String },
  paymentMethod: { type: String, enum: ['online', 'cod'], required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'cod'], default: 'pending' },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },
  orderStatus: { 
    type: String, 
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
    default: 'pending',
    index: true
  },
  completedAt: { type: Date },
  cancelledAt: { type: Date },
  cancellationReason: { type: String },
}, { timestamps: true });

// Compound indexes for better query performance
OrderSchema.index({ email: 1, orderStatus: 1 });
OrderSchema.index({ userId: 1, createdAt: -1 });
OrderSchema.index({ orderStatus: 1, createdAt: -1 });
OrderSchema.index({ bookingDate: 1, orderStatus: 1 });

export const OrderModel = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

