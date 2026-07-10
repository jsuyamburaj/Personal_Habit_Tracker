import { Card, Row, Col } from 'react-bootstrap';

export default function CompletionStats({ data }) {
  const totalCompletions = data?.reduce((sum, day) => sum + day.completed, 0) || 0;
  const averageCompletion = data?.length > 0 
    ? (totalCompletions / data.length).toFixed(1) 
    : 0;

  const bestDay = data?.reduce((best, current) => 
    current.completed > (best?.completed || 0) ? current : best
  , null);

  const stats = [
    {
      label: 'Total Completions',
      value: totalCompletions,
      icon: 'bi-check2-circle',
      color: 'success'
    },
    {
      label: 'Daily Average',
      value: averageCompletion,
      icon: 'bi-calculator',
      color: 'info'
    },
    {
      label: 'Best Day',
      value: bestDay ? bestDay.completed : 0,
      subtext: bestDay ? new Date(bestDay.date).toLocaleDateString() : '',
      icon: 'bi-trophy',
      color: 'warning'
    }
  ];

  return (
    <Row className="g-3">
      {stats.map((stat, index) => (
        <Col key={index} md={4}>
          <Card className={`border-${stat.color} bg-${stat.color} bg-opacity-10`}>
            <Card.Body className="text-center">
              <i className={`bi ${stat.icon} fs-2 text-${stat.color} mb-2`}></i>
              <h3 className="fw-bold mb-1">{stat.value}</h3>
              <p className="text-muted mb-0">{stat.label}</p>
              {stat.subtext && (
                <small className="text-muted">{stat.subtext}</small>
              )}
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}