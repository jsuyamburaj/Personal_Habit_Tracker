export const ACHIEVEMENTS = {
  FIRST_STEP: {
    id: 'first_step',
    name: 'First Step',
    description: 'Complete your first habit',
    icon: '🌟',
    requirement: 1,
    type: 'completion'
  },
  WEEK_STREAK: {
    id: 'week_streak',
    name: 'Consistency Beginner',
    description: '7-day streak on any habit',
    icon: '🥉',
    requirement: 7,
    type: 'streak'
  },
  MONTH_STREAK: {
    id: 'month_streak',
    name: 'Consistency Master',
    description: '30-day streak on any habit',
    icon: '🥈',
    requirement: 30,
    type: 'streak'
  },
  HUNDRED_DAY_STREAK: {
    id: 'hundred_day_streak',
    name: 'Habit Legend',
    description: '100-day streak on any habit',
    icon: '🥇',
    requirement: 100,
    type: 'streak'
  },
  YEAR_STREAK: {
    id: 'year_streak',
    name: 'Year Champion',
    description: '365-day streak on any habit',
    icon: '🏆',
    requirement: 365,
    type: 'streak'
  }
};

export const checkAchievements = (habits, completions) => {
  const earned = [];
  
  // Check streak achievements
  habits.forEach(habit => {
    Object.values(ACHIEVEMENTS).forEach(achievement => {
      if (achievement.type === 'streak' && habit.streak?.longest >= achievement.requirement) {
        earned.push({
          ...achievement,
          habitId: habit._id,
          habitTitle: habit.title,
          earnedAt: new Date()
        });
      }
    });
  });
  
  return earned;
};