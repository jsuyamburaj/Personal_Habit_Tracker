import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import User from '../backend/src/models/User.js';
import Habit from '../backend/src/models/Habit.js';
import HabitCompletion from '../backend/src/models/HabitCompletion.js';

dotenv.config();

const backupDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Fetch all data
    const users = await User.find({}).select('-password');
    const habits = await Habit.find({});
    const completions = await HabitCompletion.find({});

    const backupData = {
      timestamp: new Date().toISOString(),
      stats: {
        users: users.length,
        habits: habits.length,
        completions: completions.length
      },
      data: {
        users,
        habits,
        completions
      }
    };

    // Create backup directory if it doesn't exist
    const backupDir = path.join(process.cwd(), 'backups');
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir);
    }

    // Save backup file
    const filename = `backup-${new Date().toISOString().split('T')[0]}.json`;
    const filepath = path.join(backupDir, filename);
    
    fs.writeFileSync(filepath, JSON.stringify(backupData, null, 2));
    
    console.log(`Backup created successfully: ${filename}`);
    console.log('Backup summary:');
    console.log(`- Users: ${users.length}`);
    console.log(`- Habits: ${habits.length}`);
    console.log(`- Completions: ${completions.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error creating backup:', error);
    process.exit(1);
  }
};

backupDatabase();