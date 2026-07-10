import { Card, Badge } from 'react-bootstrap';
import { format } from 'date-fns';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function CalendarDay({ date, completions, habits, isCurrentMonth, isToday, onClick }) {
  const dateStr = format(date, 'yyyy-MM-dd');
  const completedHabits = completions.filter(c => c.completed);
  
  const getCategoryColor = (category) => {
    const cat = HABIT_CATEGORIES.find(c => c.id === category);
    return cat?.color || '#6c757d';
  };

  return (
    <Card 
      className={`calendar-day h-100 ${!isCurrentMonth ? 'bg-light' : ''} ${isToday ? 'border-primary' : ''}`}
      style={{ cursor: 'pointer', minHeight: '100px' }}
      onClick={onClick}
    >
      <Card.Body className="p-2">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className={`fw-bold ${isToday ? 'text-primary' : ''}`}>
            {format(date, 'd')}
          </span>
          {completedHabits.length > 0 && (
            <Badge bg="success" pill>
              {completedHabits.length}
            </Badge>
          )}
        </div>
        
        <div className="habit-dots">
          {completedHabits.slice(0, 3).map((completion, index) => {
            const habit = habits.find(h => h._id === completion.habitId);
            return (
              <div
                key={index}
                className="habit-dot mb-1"
                style={{ 
                  backgroundColor: getCategoryColor(habit?.category),
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  display: 'inline-block',
                  marginRight: '4px'
                }}
                title={habit?.title}
              />
            );
          })}
          {completedHabits.length > 3 && (
            <small className="text-muted">+{completedHabits.length - 3}</small>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}