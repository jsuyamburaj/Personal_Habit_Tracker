import { Form, Row, Col } from 'react-bootstrap';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function CategoryPreferences() {
  return (
    <>
      <h5 className="fw-bold mb-4">Category Preferences</h5>
      
      <Row>
        {HABIT_CATEGORIES.map((category) => (
          <Col md={6} key={category.id} className="mb-3">
            <div className="border rounded p-3">
              <div className="d-flex align-items-center mb-2">
                <span className="fs-3 me-2">{category.icon}</span>
                <div>
                  <h6 className="mb-0">{category.name}</h6>
                  <small className="text-muted">{category.description}</small>
                </div>
              </div>
              <Form.Group className="mt-2">
                <Form.Select size="sm">
                  <option>Default Color</option>
                  <option>Red</option>
                  <option>Blue</option>
                  <option>Green</option>
                </Form.Select>
              </Form.Group>
              <Form.Check
                type="switch"
                id={`default-${category.id}`}
                label="Make default category"
                className="mt-2"
              />
            </div>
          </Col>
        ))}
      </Row>
    </>
  );
}