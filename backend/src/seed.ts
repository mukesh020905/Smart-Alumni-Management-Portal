import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

import User from './models/user.model';
import Event from './models/event.model';
import Notification from './models/notification.model';
// Import other models as needed

// FIX: Declare __dirname to resolve "Cannot find name '__dirname'" error in some TypeScript environments.
declare const __dirname: string;

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/alumniconnect';

const MOCK_USERS_INITIAL = [
    {
      _id: 'user-student-mukesh',
      id: 'user-student-mukesh',
      name: 'Mukesh S (Student)',
      email: 'student@test.com',
      password: 'password123',
      role: 'Student',
      status: 'Active',
      profilePhotoUrl: 'https://i.pravatar.cc/150?u=student',
      profile: {
        name: 'Mukesh S (Student)',
        headline: 'Computer Science Student at University',
        email: 'student@test.com',
        profilePicture: 'https://i.pravatar.cc/150?u=student',
        skills: ['React', 'TypeScript', 'Node.js', 'Python', 'PyTorch/TensorFlow'],
      }
    },
    {
      _id: 'user-alumni-priya',
      id: 'user-alumni-priya',
      name: 'Priya Sharma (Alumni)',
      email: 'alumni@test.com',
      password: 'password123',
      role: 'Alumni',
      status: 'Active',
      profilePhotoUrl: 'https://i.pravatar.cc/150?u=alumni',
      profile: {
        name: 'Priya Sharma (Alumni)',
        headline: 'Product Manager at Google',
        email: 'alumni@test.com',
        profilePicture: 'https://i.pravatar.cc/150?u=alumni',
        isMentor: true,
      }
    },
    {
      _id: 'user-faculty-suresh',
      id: 'user-faculty-suresh',
      name: 'Dr. Suresh (Faculty)',
      email: 'faculty@test.com',
      password: 'password123',
      role: 'Faculty',
      status: 'Active',
      profilePhotoUrl: 'https://i.pravatar.cc/150?u=faculty',
      profile: {
        name: 'Dr. Suresh (Faculty)',
        headline: 'Professor of Computer Science',
        email: 'faculty@test.com',
        profilePicture: 'https://i.pravatar.cc/150?u=faculty',
        isMentor: true,
      }
    },
    {
      _id: 'user-admin-admin',
      id: 'user-admin-admin',
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'password123',
      role: 'Admin',
      status: 'Active',
      profilePhotoUrl: 'https://i.pravatar.cc/150?u=admin',
      profile: { name: 'Admin User', headline: 'Platform Administrator', email: 'admin@test.com', profilePicture: 'https://i.pravatar.cc/150?u=admin' }
    },
];

const MOCK_EVENTS_INITIAL = [
    {
        _id: 'evt-1', title: 'Annual Alumni Meet', description: 'Join us for the annual alumni reunion...',
        eventType: 'Reunion', purpose: 'Networking', date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), location: 'University Auditorium',
        capacity: 200, status: 'past',
        createdBy: 'user-alumni-priya',
        participants: ['user-student-mukesh', 'user-alumni-priya'],
        audience: ['Alumni', 'Faculty'],
    },
    {
        _id: 'evt-2', title: 'Workshop on AI Ethics', description: 'A deep dive into the ethical considerations...',
        eventType: 'Workshop', purpose: 'Skill Development', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), location: 'Virtual / Zoom',
        capacity: 50, status: 'upcoming',
        createdBy: 'user-faculty-suresh',
        participants: [],
        audience: ['Alumni', 'Faculty', 'Student'],
    },
];

const MOCK_NOTIFICATIONS_INITIAL = [
    {
        _id: 'notif-1',
        user: 'user-student-mukesh',
        fromUser: 'user-faculty-suresh',
        type: 'GENERIC_INFO',
        message: 'posted a new event: "Workshop on AI Ethics".',
        isRead: false,
        createdAt: new Date(),
    }
];

import bcrypt from 'bcryptjs';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Event.deleteMany({});
    await Notification.deleteMany({});

    console.log('Cleared existing data.');

    // Hash passwords for seed users
    const hashedUsers = await Promise.all(
      MOCK_USERS_INITIAL.map(async (u) => {
        const hashedPassword = await bcrypt.hash(u.password, 12);
        const { _id, id, ...rest } = u;
        return {
          ...rest,
          password: hashedPassword,
        };
      })
    );

    // Insert new data
    const createdUsers = await User.create(hashedUsers);
    console.log(`Seeded ${createdUsers.length} users successfully!`);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
  }
};

seedDatabase();
