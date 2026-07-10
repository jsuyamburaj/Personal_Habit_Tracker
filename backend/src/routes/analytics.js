import express from 'express';
import { protect } from '../middleware/auth.js';
import Habit from '../models/Habit.js';
import HabitCompletion from '../models/HabitCompletion.js';
import { calculateStreak } from '../utils/streakCalculator.js';

const router = express.Router();

router.use(protect);

// @route   GET /api/analytics/weekly
router.get('/weekly', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }

    const habitIds = habits.map(h => h._id);
    const completions = await HabitCompletion.find({
      habitId: { $in: habitIds },
      date: { $in: dates }
    });

    const weeklyData = dates.map(date => {
      const dayCompletions = completions.filter(c => c.date === date);
      const completedCount = dayCompletions.length;
      const totalHabits = habits.length;
      
      return {
        date,
        completed: completedCount,
        total: totalHabits,
        percentage: totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0
      };
    });

    res.json(weeklyData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/analytics/monthly
router.get('/monthly', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    
    const dates = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }

    const habitIds = habits.map(h => h._id);
    const completions = await HabitCompletion.find({
      habitId: { $in: habitIds },
      date: { $in: dates }
    });

    const monthlyData = dates.map(date => {
      const dayCompletions = completions.filter(c => c.date === date);
      const completedCount = dayCompletions.length;
      const totalHabits = habits.length;
      
      return {
        date,
        completed: completedCount,
        total: totalHabits,
        percentage: totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0
      };
    });

    res.json(monthlyData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/analytics/categories
router.get('/categories', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    const categories = ['health', 'study', 'work', 'selfcare', 'learning'];
    
    const categoryStats = await Promise.all(categories.map(async (category) => {
      const categoryHabits = habits.filter(h => h.category === category);
      const habitIds = categoryHabits.map(h => h._id);
      
      const completions = await HabitCompletion.find({
        habitId: { $in: habitIds },
        completed: true
      });

      const totalPossible = categoryHabits.length * 30; // Last 30 days
      const completed = completions.length;
      
      return {
        category,
        totalHabits: categoryHabits.length,
        completed,
        percentage: totalPossible > 0 ? (completed / totalPossible) * 100 : 0
      };
    }));

    res.json(categoryStats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/analytics/most-consistent
router.get('/most-consistent', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    
    const habitStats = await Promise.all(habits.map(async (habit) => {
      const completions = await HabitCompletion.find({
        habitId: habit._id,
        completed: true
      });
      
      const streak = calculateStreak(completions);
      
      return {
        habit: habit.title,
        category: habit.category,
        currentStreak: streak.current,
        longestStreak: streak.longest,
        totalCompletions: completions.length
      };
    }));

    // Sort by current streak
    habitStats.sort((a, b) => b.currentStreak - a.currentStreak);
    
    res.json(habitStats[0] || null);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;