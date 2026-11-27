import mongoose from 'mongoose';
import { env } from './env.js';
import { seedDatabaseIfEmpty } from '../seed/seedData.js';

export async function connectDatabase() {
  if (!env.mongodbUri) {
    throw new Error(
      'MONGODB_URI is not set. Add your MongoDB connection string to the .env file.'
    );
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${mongoose.connection.host}`);

  const seedSummary = await seedDatabaseIfEmpty();
  if (seedSummary.seeded) {
    console.log(
      `Seeded sample data: ${seedSummary.menuCount} menu items, ${seedSummary.testimonialCount} testimonials`
    );
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
