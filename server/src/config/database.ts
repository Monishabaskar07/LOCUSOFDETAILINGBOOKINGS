import mongoose from 'mongoose';
import { ENV } from './env.js';

let mongod: any = null;

export async function connectDatabase(): Promise<typeof mongoose> {
  const options: mongoose.ConnectOptions = {
    serverSelectionTimeoutMS: 5000,
    autoIndex: true,
  };

  if (ENV.MONGODB_URI && ENV.MONGODB_URI.trim().length > 0) {
    try {
      console.log(`[DB] Attempting connection to configured MongoDB at ${ENV.MONGODB_URI.replace(/\/\/.*@/, '//***@')}...`);
      const conn = await mongoose.connect(ENV.MONGODB_URI, options);
      console.log('[DB] Successfully connected to configured MongoDB');
      return conn;
    } catch (err: any) {
      console.warn(`[DB] Connection to MONGODB_URI failed: ${err.message}`);
      if (ENV.NODE_ENV === 'production') {
        throw err;
      }
      console.log('[DB] Falling back to high-performance in-memory MongoDB for development...');
    }
  }

  // Fallback to MongoMemoryServer for development / instant standalone execution
  try {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    mongod = await MongoMemoryServer.create({
      instance: {
        dbName: 'locus_detailing_booking',
      },
    });
    const memoryUri = mongod.getUri();
    console.log(`[DB] Starting embedded MongoDB server at ${memoryUri}`);
    const conn = await mongoose.connect(memoryUri, options);
    console.log('[DB] Embedded MongoDB connected and ready.');
    return conn;
  } catch (memErr: any) {
    console.error('[DB] Failed to start embedded MongoDB:', memErr.message);
    throw memErr;
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
}
