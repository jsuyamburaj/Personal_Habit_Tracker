import { Card, ListGroup } from 'react-bootstrap';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function HabitLegend({ habits }) {
  const categories = habits.reduce((acc, habit) => {
    if (!acc[habit.category]) {
      acc[habit.category] = {
        count: 0,
        ...HABIT_CATEGORIES.find(c => c.id === habit.category)
      };
    }
    acc[habit.category].count++;
    return acc;
  }, {});

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">Habit Legend</h6>
      </Card.Header>
      <ListGroup variant="flush">
        {Object.values(categories).map((category) => (
          <ListGroup.Item key={category.id} className="d-flex align-items-center">
            <span 
              className="habit-dot me-2"
              style={{ 
                backgroundColor: category.color,
                width: '12px',
                height: '12px',
                borderRadius: '50%'
              }}
            />
            <span className="flex-grow-1">
              {category.icon} {category.name}
            </span>
            <span className="badge bg-secondary rounded-pill">
              {category.count}
            </span>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}