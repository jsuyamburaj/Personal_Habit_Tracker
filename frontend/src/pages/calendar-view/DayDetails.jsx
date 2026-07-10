import { ListGroup, Button, Badge } from 'react-bootstrap';
import { format } from 'date-fns';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function DayDetails({ date, habits, onToggleHabit }) {
  const dateStr = format(date, 'yyyy-MM-dd');

  const getCategoryColor = (category) => {
    const cat = HABIT_CATEGORIES.find(c => c.id === category);
    return cat?.color || '#6c757d';
  };

  return (
    <div>
      <p className="text-muted mb-3">
        <i className="bi bi-info-circle me-2"></i>
        Click on a habit to mark it as complete or incomplete
      </p>
      
      <ListGroup>
        {habits.map((habit) => (
          <ListGroup.Item
            key={habit._id}
            className="d-flex justify-content-between align-items-center"
          >
            <div>
              <span className="me-2">{habit.icon}</span>
              <span className="fw-medium">{habit.title}</span>
              <Badge 
                bg="light" 
                text="dark"
                className="ms-2"
                style={{ 
                  borderLeft: `3px solid ${getCategoryColor(habit.category)}`
                }}
              >
                {habit.category}
              </Badge>
            </div>
            <Button
              variant={habit.completed ? 'success' : 'outline-secondary'}
              size="sm"
              onClick={() => onToggleHabit(habit._id)}
            >
              {habit.completed ? (
                <>
                  <i className="bi bi-check-circle-fill me-1"></i>
                  Completed
                </>
              ) : (
                <>
                  <i className="bi bi-circle me-1"></i>
                  Mark Complete
                </>
              )}
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}