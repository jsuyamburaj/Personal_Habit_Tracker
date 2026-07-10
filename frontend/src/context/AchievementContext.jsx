import { createContext, useState, useContext, useEffect } from 'react';
import { useHabits } from './HabitContext';
import { STREAK_MILESTONES } from '../utils/constants';

const AchievementContext = createContext();

export const useAchievements = () => {
  const context = useContext(AchievementContext);
  if (!context) {
    throw new Error('useAchievements must be used within an AchievementProvider');
  }
  return context;
};

export const AchievementProvider = ({ children }) => {
  const { habits } = useHabits();
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    calculateAchievements();
  }, [habits]);

  const calculateAchievements = () => {
    const newAchievements = [];
    
    habits.forEach(habit => {
      STREAK_MILESTONES.forEach(milestone => {
        if (habit.streak?.longest >= milestone.days) {
          newAchievements.push({
            habitId: habit._id,
            habitTitle: habit.title,
            milestone: milestone.days,
            name: milestone.name,
            icon: milestone.icon,
            achievedAt: new Date()
          });
        }
      });
    });

    setAchievements(newAchievements);
    setLoading(false);
  };

  const checkMilestone = (habitId) => {
    const habit = habits.find(h => h._id === habitId);
    if (!habit) return null;

    const milestone = STREAK_MILESTONES.find(m => m.days === habit.streak?.current);
    return milestone || null;
  };

  const value = {
    achievements,
    loading,
    checkMilestone
  };

  return (
    <AchievementContext.Provider value={value}>
      {children}
    </AchievementContext.Provider>
  );
};