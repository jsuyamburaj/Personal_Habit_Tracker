import { useState } from 'react';
import { format } from 'date-fns';
import { Card, Badge, ButtonGroup } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { useAchievements } from '../../context/AchievementContext';
import Button from '../ui/Button';
import StreakBadge from '../streaks/StreakBadge';
import Confetti from '../ui/Confetti';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function HabitCard({ habit }) {
  const { toggleCompletion, deleteHabit } = useHabits();
  const { checkMilestone } = useAchievements();
  const [showConfetti, setShowConfetti] = useState(false);
  const [completing, setCompleting] = useState(false);

  const category = HABIT_CATEGORIES.find(c => c.id === habit.category);
  const today = format(new Date(), 'yyyy-MM-dd');

  const getCategoryBadgeVariant = (category) => {
    const variants = {
      health: 'danger',
      study: 'primary',
      work: 'warning',
      selfcare: 'success',
      learning: 'purple'
    };
    return variants[category] || 'secondary';
  };

  const handleToggle = async () => {
    setCompleting(true);
    const completion = await toggleCompletion(habit._id, today);
    
    if (completion?.completed) {
      const milestone = checkMilestone(habit._id);
      if (milestone) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
    
    setCompleting(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      await deleteHabit(habit._id);
    }
  };

  return (
    <>
      {showConfetti && <Confetti />}
      <Card className="h-100 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <Card.Title className="h5 mb-2">{habit.title}</Card.Title>
              <Badge 
                bg={getCategoryBadgeVariant(habit.category)}
                className="px-3 py-2"
              >
                {category?.icon} {category?.name}
              </Badge>
            </div>
            <StreakBadge habitId={habit._id} />
          </div>

          {habit.reminderTime && (
            <div className="text-muted mb-3">
              <i className="bi bi-bell me-2"></i>
              <small>Reminder: {habit.reminderTime}</small>
            </div>
          )}

          <div className="d-flex gap-2 mt-4">
            <Button
              onClick={handleToggle}
              disabled={completing}
              variant="success"
              className="flex-grow-1"
            >
              {completing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Processing...
                </>
              ) : (
                <>
                  <i className="bi bi-check-circle me-2"></i>
                  Complete Today
                </>
              )}
            </Button>
            <Button
              onClick={handleDelete}
              variant="danger"
              className="px-3"
            >
              <i className="bi bi-trash"></i>
            </Button>
          </div>
        </Card.Body>
      </Card>
    </>
  );
}