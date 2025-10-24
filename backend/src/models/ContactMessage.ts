import mongoose, { Schema } from 'mongoose';

export interface IContactMessage {
  name: string;
  email: string;
  message: string;
}

const ContactMessageSchema = new Schema<IContactMessage>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
}, { timestamps: true });

export const ContactMessageModel = mongoose.models.ContactMessage || mongoose.model<IContactMessage>('ContactMessage', ContactMessageSchema);

