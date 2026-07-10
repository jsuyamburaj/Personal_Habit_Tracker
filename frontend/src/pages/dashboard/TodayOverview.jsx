import { useState, useEffect } from 'react';
import { Row, Col, Card, ListGroup, Badge, ProgressBar } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { getCategoryIcon } from '../../utils/categoryUtils';

export default function TodayOverview() {
  const { habits, completions, toggleCompletion } = useHabits();
  const navigate = useNavigate();
  const [todayCompletions, setTodayCompletions] = useState([]);
  const today = format(new Date(), 'yyyy-MM-dd');

  useEffect(() => {
    const todays = completions?.filter(c => c.date === today && c.completed) || [];
    setTodayCompletions(todays);
  }, [completions, today]);

  const handleToggle = async (habitId) => {
    await toggleCompletion(habitId, today);
  };

  const completedCount = todayCompletions.length;
  const totalCount = habits.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const pendingHabits = habits.filter(habit => 
    !todayCompletions.some(c => c.habitId === habit._id)
  );

  return (
    <Row className="g-4 mb-4">
      <Col md={4}>
        <Card className="shadow-sm h-100">
          <Card.Body className="text-center">
            <div className="position-relative d-inline-block mb-3">
              <div 
                className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                style={{ width: '120px', height: '120px' }}
              >
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#e9ecef"
                    strokeWidth="12"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#28a745"
                    strokeWidth="12"
                    strokeDasharray={`${progress * 3.39} 339`}
                    strokeDashoffset="0"
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                </svg>
              </div>
              <div 
                className="position-absolute top-50 start-50 translate-middle"
              >
                <h2 className="fw-bold mb-0">{completedCount}</h2>
                <small className="text-muted">of {totalCount}</small>
              </div>
            </div>
            <h5 className="fw-bold">Today's Progress</h5>
            <p className="text-muted small">
              {completedCount === totalCount ? 'All done! Great job! 🎉' : 
               `${totalCount - completedCount} habits remaining`}
            </p>
            <ProgressBar 
              now={progress} 
              label={`${Math.round(progress)}%`} 
              variant="success"
              className="mt-3"
            />
          </Card.Body>
        </Card>
      </Col>

      <Col md={8}>
        <Card className="shadow-sm h-100">
          <Card.Header className="bg-white d-flex justify-content-between align-items-center">
            <h6 className="mb-0 fw-bold">
              <i className="bi bi-list-check me-2"></i>
              Today's Habits
            </h6>
            <Badge bg="info">
              {completedCount} Completed
            </Badge>
          </Card.Header>
          <ListGroup variant="flush">
            {habits.length === 0 ? (
              <ListGroup.Item className="text-center py-5">
                <i className="bi bi-emoji-smile fs-1 text-muted"></i>
                <p className="text-muted mt-3">No habits yet. Add your first habit!</p>
              </ListGroup.Item>
            ) : (
              habits.map(habit => {
                const isCompleted = todayCompletions.some(c => c.habitId === habit._id);
                return (
                  <ListGroup.Item 
                    key={habit._id}
                    className="d-flex justify-content-between align-items-center"
                    action
                    onClick={() => navigate(`/habit/${habit._id}`)}
                  >
                    <div className="d-flex align-items-center">
                      <span className="fs-4 me-3">{habit.icon || getCategoryIcon(habit.category)}</span>
                      <div>
                        <h6 className={`mb-1 ${isCompleted ? 'text-muted text-decoration-line-through' : ''}`}>
                          {habit.title}
                        </h6>
                        <small className="text-muted">
                          <Badge bg="light" text="dark" className="me-2">
                            {habit.category}
                          </Badge>
                          {habit.streak?.current > 0 && (
                            <span className="text-warning">
                              <i className="bi bi-fire me-1"></i>
                              {habit.streak.current} day streak
                            </span>
                          )}
                        </small>
                      </div>
                    </div>
                    <div>
                      {isCompleted ? (
                        <Badge bg="success" pill className="px-3 py-2">
                          <i className="bi bi-check-circle me-1"></i>
                          Done
                        </Badge>
                      ) : (
                        <Button
                          variant="outline-success"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggle(habit._id);
                          }}
                        >
                          <i className="bi bi-check-circle me-1"></i>
                          Complete
                        </Button>
                      )}
                    </div>
                  </ListGroup.Item>
                );
              })
            )}
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
}