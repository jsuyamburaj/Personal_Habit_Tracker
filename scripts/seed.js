import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from '../backend/src/models/User.js';
import Habit from '../backend/src/models/Habit.js';
import HabitCompletion from '../backend/src/models/HabitCompletion.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Habit.deleteMany({});
    await HabitCompletion.deleteMany({});
    console.log('Cleared existing data');

    // Create test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: hashedPassword
    });
    console.log('Created test user');

    // Create sample habits
    const habits = await Habit.insertMany([
      {
        userId: user._id,
        title: 'Morning Meditation',
        category: 'selfcare',
        reminderTime: '07:00',
        createdAt: new Date()
      },
      {
        userId: user._id,
        title: 'Daily Exercise',
        category: 'health',
        reminderTime: '17:00',
        createdAt: new Date()
      },
      {
        userId: user._id,
        title: 'Read for 30 minutes',
        category: 'study',
        reminderTime: '20:00',
        createdAt: new Date()
      },
      {
        userId: user._id,
        title: 'Work on project',
        category: 'work',
        reminderTime: '10:00',
        createdAt: new Date()
      },
      {
        userId: user._id,
        title: 'Learn something new',
        category: 'learning',
        reminderTime: '15:00',
        createdAt: new Date()
      }
    ]);
    console.log('Created sample habits');

    // Create sample completions for the last 30 days
    const completions = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Randomly complete habits (80% chance for first habit, decreasing for others)
      habits.forEach((habit, index) => {
        const probability = 0.8 - (index * 0.1);
        if (Math.random() < probability) {
          completions.push({
            habitId: habit._id,
            date: dateStr,
            completed: true
          });
        }
      });
    }

    await HabitCompletion.insertMany(completions);
    console.log(`Created ${completions.length} sample completions`);

    console.log('Database seeded successfully!');
    console.log('Test user credentials:');
    console.log('Email: test@example.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();