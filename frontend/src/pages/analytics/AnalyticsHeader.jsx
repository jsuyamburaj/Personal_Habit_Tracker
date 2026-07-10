import { Row, Col, Card } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';

export default function AnalyticsHeader() {
  const { habits, completions } = useHabits();

  const totalHabits = habits.length;
  const totalCompletions = completions?.length || 0;
  const activeStreaks = habits.filter(h => (h.streak?.current || 0) > 0).length;
  
  const bestStreak = Math.max(...habits.map(h => h.streak?.longest || 0), 0);
  
  const stats = [
    {
      title: 'Total Habits',
      value: totalHabits,
      icon: 'bi-list-check',
      color: 'primary',
      bgColor: 'primary'
    },
    {
      title: 'Completions',
      value: totalCompletions,
      icon: 'bi-check-circle',
      color: 'success',
      bgColor: 'success'
    },
    {
      title: 'Active Streaks',
      value: activeStreaks,
      icon: 'bi-fire',
      color: 'warning',
      bgColor: 'warning'
    },
    {
      title: 'Best Streak',
      value: `${bestStreak} days`,
      icon: 'bi-trophy',
      color: 'info',
      bgColor: 'info'
    }
  ];

  return (
    <Row className="g-4 mb-4">
      {stats.map((stat, index) => (
        <Col key={index} md={3}>
          <Card className={`border-${stat.color} shadow-sm h-100`}>
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className={`bg-${stat.bgColor} bg-opacity-10 p-3 rounded-circle me-3`}>
                  <i className={`bi ${stat.icon} fs-4 text-${stat.color}`}></i>
                </div>
                <div>
                  <h6 className="text-muted mb-1">{stat.title}</h6>
                  <h3 className="fw-bold mb-0">{stat.value}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}