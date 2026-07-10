import express from 'express';
import { protect } from '../middleware/auth.js';
import Habit from '../models/Habit.js';
import HabitCompletion from '../models/HabitCompletion.js';
import { calculateStreak, checkMilestone } from '../utils/streakCalculator.js';

const router = express.Router();

router.use(protect);

// @route   POST /api/habits/:id/complete
router.post('/habits/:id/complete', async (req, res) => {
  try {
    const { date } = req.body;
    
    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const habit = await Habit.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    let completion = await HabitCompletion.findOne({
      habitId: habit._id,
      date
    });

    let milestoneReached = null;

    if (completion) {
      completion.completed = !completion.completed;
      await completion.save();
    } else {
      completion = await HabitCompletion.create({
        habitId: habit._id,
        date,
        completed: true
      });
    }

    // Check for streak milestones
    if (completion.completed) {
      const allCompletions = await HabitCompletion.find({ 
        habitId: habit._id,
        completed: true 
      });
      const streak = calculateStreak(allCompletions);
      
      if (checkMilestone(streak.current)) {
        milestoneReached = streak.current;
      }
    }

    res.json({ completion, milestoneReached });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/habits/:id/completions
router.get('/habits/:id/completions', async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    const completions = await HabitCompletion.find({
      habitId: habit._id
    }).sort({ date: -1 });

    const streak = calculateStreak(completions);

    res.json({ completions, streak });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/completions/today
router.get('/today', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    const habits = await Habit.find({ userId: req.user._id });
    const habitIds = habits.map(h => h._id);

    const completions = await HabitCompletion.find({
      habitId: { $in: habitIds },
      date: today,
      completed: true
    });

    res.json(completions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;