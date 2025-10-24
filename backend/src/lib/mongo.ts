import mongoose from 'mongoose';

let isConnected = false;

export async function connectMongo(): Promise<typeof mongoose> {
  if (isConnected) return mongoose;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI not set');
  const conn = await mongoose.connect(uri);
  isConnected = conn.connection.readyState === 1;
  return conn;
}

