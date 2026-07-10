import { Card, Table, Badge } from 'react-bootstrap';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function StreakComparison({ habits }) {
  const getCategoryColor = (category) => {
    const cat = HABIT_CATEGORIES.find(c => c.id === category);
    return cat?.color || '#6c757d';
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">Streak Comparison</h6>
      </Card.Header>
      <Card.Body>
        <Table hover responsive>
          <thead>
            <tr>
              <th>Habit</th>
              <th>Category</th>
              <th className="text-center">Current</th>
              <th className="text-center">Longest</th>
            </tr>
          </thead>
          <tbody>
            {habits?.map((habit) => (
              <tr key={habit._id}>
                <td className="fw-medium">{habit.title}</td>
                <td>
                  <Badge 
                    style={{ 
                      backgroundColor: getCategoryColor(habit.category),
                      color: 'white'
                    }}
                  >
                    {habit.category}
                  </Badge>
                </td>
                <td className="text-center">
                  <span className="fw-bold text-success">
                    {habit.streak?.current || 0}
                  </span>
                </td>
                <td className="text-center">
                  <span className="fw-bold text-primary">
                    {habit.streak?.longest || 0}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}