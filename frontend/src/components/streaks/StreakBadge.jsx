import { useState, useEffect } from 'react';
import { OverlayTrigger, Tooltip, Badge } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { calculateStreak } from '../../utils/streakUtils';

export default function StreakBadge({ habitId }) {
  const [streak, setStreak] = useState({ current: 0, longest: 0 });
  const { habits } = useHabits();

  useEffect(() => {
    const habit = habits.find(h => h._id === habitId);
    if (habit?.streak) {
      setStreak(habit.streak);
    }
  }, [habits, habitId]);

  const getStreakColor = (days) => {
    if (days >= 100) return '#FFD700'; // Gold
    if (days >= 30) return '#C0C0C0';  // Silver
    if (days >= 7) return '#CD7F32';    // Bronze
    return '#6c757d';                   // Gray
  };

  const getStreakIcon = (days) => {
    if (days >= 100) return '🏆';
    if (days >= 30) return '🥈';
    if (days >= 7) return '🥉';
    return '🔥';
  };

  if (streak.current === 0) return null;

  return (
    <OverlayTrigger
      placement="top"
      overlay={
        <Tooltip>
          <div>
            <div>Current streak: {streak.current} days</div>
            <div>Longest streak: {streak.longest} days</div>
          </div>
        </Tooltip>
      }
    >
      <Badge 
        bg="light" 
        text="dark"
        className="px-3 py-2 border"
        style={{ cursor: 'help' }}
      >
        <span style={{ color: getStreakColor(streak.current) }}>
          {getStreakIcon(streak.current)}
        </span>
        <span className="ms-1 fw-bold">{streak.current}</span>
      </Badge>
    </OverlayTrigger>
  );
}