import mongoose, { Schema } from 'mongoose';

export interface IUser {
  email: string;
  passwordHash?: string;
  name?: string;
  picture?: string;
  provider: 'local' | 'google';
  googleId?: string;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String },
  name: { type: String },
  picture: { type: String },
  provider: { type: String, enum: ['local', 'google'], default: 'local' },
  googleId: { type: String, unique: true, sparse: true },
}, { timestamps: true });

export const UserModel = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

