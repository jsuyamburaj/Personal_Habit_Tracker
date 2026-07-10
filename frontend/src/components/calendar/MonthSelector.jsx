import { Row, Col, Button } from 'react-bootstrap';
import { format } from 'date-fns';

export default function MonthSelector({ currentDate, onPrevMonth, onNextMonth }) {
  return (
    <Row className="align-items-center">
      <Col xs="auto">
        <Button variant="outline-secondary" size="sm" onClick={onPrevMonth}>
          <i className="bi bi-chevron-left"></i>
        </Button>
      </Col>
      <Col className="text-center">
        <h5 className="mb-0 fw-bold">
          {format(currentDate, 'MMMM yyyy')}
        </h5>
      </Col>
      <Col xs="auto">
        <Button variant="outline-secondary" size="sm" onClick={onNextMonth}>
          <i className="bi bi-chevron-right"></i>
        </Button>
      </Col>
    </Row>
  );
}