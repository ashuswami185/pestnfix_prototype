import mongoose, { Schema } from 'mongoose';

export interface IBooking {
  service: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  message?: string;
}

const BookingSchema = new Schema<IBooking>({
  service: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  message: { type: String },
}, { timestamps: true });

export const BookingModel = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

