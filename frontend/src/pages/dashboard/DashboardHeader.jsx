import { Row, Col, Card } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { format } from 'date-fns';

export default function DashboardHeader() {
  const { habits, completions } = useHabits();
  
  const today = format(new Date(), 'EEEE, MMMM d, yyyy');
  const totalHabits = habits.length;
  const completedToday = completions?.filter(c => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return c.date === todayStr && c.completed;
  }).length || 0;
  
  const activeStreaks = habits.filter(h => (h.streak?.current || 0) > 0).length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  return (
    <Row className="mb-4">
      <Col>
        <Card className="bg-primary text-white shadow-sm">
          <Card.Body>
            <Row className="align-items-center">
              <Col>
                <h6 className="text-white-50 mb-2">Welcome Back!</h6>
                <h3 className="mb-0">{today}</h3>
              </Col>
              <Col xs="auto" className="text-end">
                <div className="d-flex gap-4">
                  <div>
                    <h4 className="mb-0">{totalHabits}</h4>
                    <small className="text-white-50">Total Habits</small>
                  </div>
                  <div>
                    <h4 className="mb-0">{completedToday}</h4>
                    <small className="text-white-50">Completed Today</small>
                  </div>
                  <div>
                    <h4 className="mb-0">{activeStreaks}</h4>
                    <small className="text-white-50">Active Streaks</small>
                  </div>
                  <div>
                    <h4 className="mb-0">{completionRate}%</h4>
                    <small className="text-white-50">Completion Rate</small>
                  </div>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}