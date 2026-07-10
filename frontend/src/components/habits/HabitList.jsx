import { Row, Col, Alert } from 'react-bootstrap';
import HabitCard from './HabitCard';
import LoadingSpinner from '../ui/LoadingSpinner';

export default function HabitList({ habits, loading, filter }) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (habits.length === 0) {
    return (
      <Alert variant="info" className="text-center">
        <i className="bi bi-info-circle fs-4 d-block mb-2"></i>
        <p className="mb-0">No habits found. Start by adding a new habit!</p>
      </Alert>
    );
  }

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {habits.map((habit) => (
        <Col key={habit._id}>
          <HabitCard habit={habit} />
        </Col>
      ))}
    </Row>
  );
}