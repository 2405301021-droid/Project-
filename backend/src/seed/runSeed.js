import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { seedDatabase } from './seedData.js';

async function run() {
  try {
    await connectDatabase();
    const forceReset = process.argv.includes('--reset');
    const summary = await seedDatabase({ forceReset });
    console.log(
      `Seed complete (${forceReset ? 'reset + upsert' : 'upsert'}): ${summary.menuCount} menu items, ${summary.testimonialCount} testimonials.`
    );
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

run();
