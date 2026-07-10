import mongoose from 'mongoose';

const habitCompletionSchema = new mongoose.Schema({
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true
  },
  date: {
    type: String, // YYYY-MM-DD format
    required: true
  },
  completed: {
    type: Boolean,
    default: true
  }
});

// Ensure one completion per habit per day
habitCompletionSchema.index({ habitId: 1, date: 1 }, { unique: true });

export default mongoose.model('HabitCompletion', habitCompletionSchema);