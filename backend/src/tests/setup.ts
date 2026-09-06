// FIX: Import jest globals to resolve typescript errors.
import { beforeAll, afterEach, afterAll } from '@jest/globals';
import mongoose from 'mongoose';

beforeAll(async () => {
  // Use a separate test database
  const mongoUri = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/alumniconnect-test';
  await mongoose.connect(mongoUri);
});

afterEach(async () => {
  // Clean up the database after each test
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});