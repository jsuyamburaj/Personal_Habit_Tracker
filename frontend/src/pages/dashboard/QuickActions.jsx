import { Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function QuickActions({ onAddHabit }) {
  const navigate = useNavigate();

  const actions = [
    {
      icon: 'bi-plus-circle',
      label: 'Add Habit',
      color: 'success',
      onClick: onAddHabit
    },
    {
      icon: 'bi-calendar-check',
      label: 'Today\'s View',
      color: 'info',
      onClick: () => {
        const today = new Date().toISOString().split('T')[0];
        navigate(`/calendar?date=${today}`);
      }
    },
    {
      icon: 'bi-graph-up',
      label: 'Analytics',
      color: 'primary',
      onClick: () => navigate('/analytics')
    },
    {
      icon: 'bi-trophy',
      label: 'Achievements',
      color: 'warning',
      onClick: () => navigate('/achievements')
    },
    {
      icon: 'bi-calendar-week',
      label: 'Calendar',
      color: 'secondary',
      onClick: () => navigate('/calendar')
    },
    {
      icon: 'bi-gear',
      label: 'Settings',
      color: 'dark',
      onClick: () => navigate('/settings')
    }
  ];

  return (
    <Row className="g-2 mb-4">
      {actions.map((action, index) => (
        <Col key={index} xs={6} md={4} lg={2}>
          <Button
            variant={`outline-${action.color}`}
            className="w-100 py-3 d-flex flex-column align-items-center"
            onClick={action.onClick}
          >
            <i className={`bi ${action.icon} fs-4 mb-2`}></i>
            <span className="small">{action.label}</span>
          </Button>
        </Col>
      ))}
    </Row>
  );
}