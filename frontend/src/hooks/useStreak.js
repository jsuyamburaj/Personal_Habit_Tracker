import { useState, useEffect } from 'react';
import { calculateStreak } from '../utils/streakUtils';

export const useStreak = (completions) => {
  const [streak, setStreak] = useState({ current: 0, longest: 0 });

  useEffect(() => {
    if (completions) {
      setStreak(calculateStreak(completions));
    }
  }, [completions]);

  return streak;
};