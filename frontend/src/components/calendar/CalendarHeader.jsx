import { Row, Col } from 'react-bootstrap';

export default function CalendarHeader() {
  return (
    <Row className="mb-2">
      {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
        <Col key={day} className="text-center fw-bold text-muted">
          {day.slice(0, 3)}
        </Col>
      ))}
    </Row>
  );
}