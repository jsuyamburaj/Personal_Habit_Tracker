import { Row, Col, Card } from 'react-bootstrap';

export default function HabitStats({ habits, completions }) {
  const totalHabits = habits.length;
  const completedToday = completions?.filter(c => {
    const today = new Date().toISOString().split('T')[0];
    return c.date === today && c.completed;
  }).length || 0;

  const completionRate = totalHabits > 0 
    ? Math.round((completedToday / totalHabits) * 100) 
    : 0;

  const stats = [
    {
      title: 'Total Habits',
      value: totalHabits,
      icon: 'bi-list-check',
      color: 'primary'
    },
    {
      title: 'Completed Today',
      value: completedToday,
      icon: 'bi-check-circle',
      color: 'success'
    },
    {
      title: 'Completion Rate',
      value: `${completionRate}%`,
      icon: 'bi-pie-chart',
      color: 'info'
    }
  ];

  return (
    <Row className="g-4 mb-4">
      {stats.map((stat, index) => (
        <Col key={index} md={4}>
          <Card className={`border-${stat.color} shadow-sm`}>
            <Card.Body className="d-flex align-items-center">
              <div className={`bg-${stat.color} bg-opacity-10 p-3 rounded-circle me-3`}>
                <i className={`bi ${stat.icon} fs-4 text-${stat.color}`}></i>
              </div>
              <div>
                <h6 className="text-muted mb-1">{stat.title}</h6>
                <h3 className="fw-bold mb-0">{stat.value}</h3>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}