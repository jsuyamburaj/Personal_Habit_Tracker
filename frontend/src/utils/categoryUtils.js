import { HABIT_CATEGORIES } from './constants';

export const getCategoryById = (id) => {
  return HABIT_CATEGORIES.find(c => c.id === id);
};

export const getCategoryIcon = (id) => {
  const category = getCategoryById(id);
  return category?.icon || '📝';
};

export const getCategoryColor = (id) => {
  const category = getCategoryById(id);
  return category?.color || '#6c757d';
};

export const getCategoryBadgeVariant = (id) => {
  const variants = {
    health: 'danger',
    study: 'primary',
    work: 'warning',
    selfcare: 'success',
    learning: 'purple'
  };
  return variants[id] || 'secondary';
};

export const groupHabitsByCategory = (habits) => {
  return habits.reduce((acc, habit) => {
    if (!acc[habit.category]) {
      acc[habit.category] = [];
    }
    acc[habit.category].push(habit);
    return acc;
  }, {});
};