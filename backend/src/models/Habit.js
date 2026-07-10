import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please provide a habit title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  category: {
    type: String,
    required: true,
    enum: ['health', 'study', 'work', 'selfcare', 'learning']
  },
  icon: {
    type: String,
    default: function() {
      const icons = {
        health: '🏋️',
        study: '📚',
        work: '💼',
        selfcare: '🧘',
        learning: '🧠'
      };
      return icons[this.category] || '📝';
    }
  },
  color: {
    type: String,
    default: function() {
      const colors = {
        health: '#EF4444',
        study: '#3B82F6',
        work: '#F59E0B',
        selfcare: '#10B981',
        learning: '#8B5CF6'
      };
      return colors[this.category] || '#3B82F6';
    }
  },
  reminderTime: {
    type: String,
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide valid time format HH:MM']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Habit', habitSchema);