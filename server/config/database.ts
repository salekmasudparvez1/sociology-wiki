import mongoose from 'mongoose';

let mongoConnected = false;

export async function connectDatabase(): Promise<{ mode: 'mongodb' | 'local-store' }> {
  if (isMongoReady()) {
    return { mode: 'mongodb' };
  }
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    mongoConnected = false;
    return { mode: 'local-store' };
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    mongoConnected = true;
    return { mode: 'mongodb' };
  } catch (err) {
    console.warn('MongoDB connection unavailable, continuing with local Mongoose-validated store:', (err as Error).message);
    mongoConnected = false;
    return { mode: 'local-store' };
  }
}

export function isMongoReady(): boolean {
  return mongoConnected && mongoose.connection.readyState === 1;
}
