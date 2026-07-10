export const HABIT_CATEGORIES = [
  {
    id: 'health',
    name: 'Health',
    icon: '🏋️',
    color: '#EF4444',
    bgColor: 'bg-danger',
    description: 'Physical wellness, exercise, diet'
  },
  {
    id: 'study',
    name: 'Study',
    icon: '📚',
    color: '#3B82F6',
    bgColor: 'bg-primary',
    description: 'Learning, courses, reading'
  },
  {
    id: 'work',
    name: 'Work',
    icon: '💼',
    color: '#F59E0B',
    bgColor: 'bg-warning',
    description: 'Professional tasks, career goals'
  },
  {
    id: 'selfcare',
    name: 'Self-care',
    icon: '🧘',
    color: '#10B981',
    bgColor: 'bg-success',
    description: 'Mental health, relaxation, mindfulness'
  },
  {
    id: 'learning',
    name: 'Learning',
    icon: '🧠',
    color: '#8B5CF6',
    bgColor: 'bg-purple',
    description: 'New skills, personal growth'
  }
];

export const STREAK_MILESTONES = [
  { days: 7, name: 'Getting Started', icon: '🥉', color: '#CD7F32' },
  { days: 30, name: 'Consistent Achiever', icon: '🥈', color: '#C0C0C0' },
  { days: 100, name: 'Habit Master', icon: '🥇', color: '#FFD700' },
  { days: 365, name: 'Year Champion', icon: '🏆', color: '#8B5CF6' }
];

export const CATEGORY_COLORS = {
  health: '#EF4444',
  study: '#3B82F6',
  work: '#F59E0B',
  selfcare: '#10B981',
  learning: '#8B5CF6'
};

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';