import { Card, ProgressBar, Badge } from 'react-bootstrap';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function CategoryBreakdown({ data }) {
  const getCategoryVariant = (category) => {
    const variants = {
      health: 'danger',
      study: 'primary',
      work: 'warning',
      selfcare: 'success',
      learning: 'purple'
    };
    return variants[category] || 'secondary';
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">Category Breakdown</h6>
      </Card.Header>
      <Card.Body>
        {data?.map((item) => {
          const category = HABIT_CATEGORIES.find(c => c.id === item.category);
          return (
            <div key={item.category} className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <div>
                  <Badge bg={getCategoryVariant(item.category)} className="me-2">
                    {category?.icon}
                  </Badge>
                  <span className="fw-medium">{category?.name}</span>
                </div>
                <span className="fw-bold">{item.percentage.toFixed(1)}%</span>
              </div>
              <ProgressBar 
                now={item.percentage} 
                variant={getCategoryVariant(item.category)}
                style={{ height: '8px' }}
              />
              <small className="text-muted">
                {item.completed} completions • {item.totalHabits} habits
              </small>
            </div>
          );
        })}
      </Card.Body>
    </Card>
  );
}