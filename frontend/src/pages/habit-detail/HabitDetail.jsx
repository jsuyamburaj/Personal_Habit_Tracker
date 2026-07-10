import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { useAchievements } from '../../context/AchievementContext';
import axios from 'axios';
import HabitCalendar from '../../components/calendar/HabitCalendar';
import StreakCounter from '../../components/streaks/StreakCounter';
import StreakMilestone from '../../components/streaks/StreakMilestone';
import StreakCalendar from '../../components/streaks/StreakCalendar';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { format, parseISO } from 'date-fns';
import { getCategoryIcon, getCategoryColor } from '../../utils/categoryUtils';
import toast from 'react-hot-toast';

export default function HabitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { habits, updateHabit, deleteHabit, toggleCompletion, getHabitCompletions } = useHabits();
  const { checkMilestone } = useAchievements();
  
  const [habit, setHabit] = useState(null);
  const [completions, setCompletions] = useState([]);
  const [streak, setStreak] = useState({ current: 0, longest: 0 });
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editForm, setEditForm] = useState({ title: '', reminderTime: '' });

  useEffect(() => {
    const foundHabit = habits.find(h => h._id === id);
    if (foundHabit) {
      setHabit(foundHabit);
      setEditForm({
        title: foundHabit.title,
        reminderTime: foundHabit.reminderTime || ''
      });
      fetchCompletions();
    } else {
      navigate('/');
    }
  }, [id, habits]);

  const fetchCompletions = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/completions/habits/${id}/completions`
      );
      setCompletions(response.data.completions);
      setStreak(response.data.streak);
    } catch (error) {
      console.error('Failed to fetch completions', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateClick = async (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const completion = await toggleCompletion(id, dateStr);
    if (completion) {
      fetchCompletions();
    }
  };

  const handleUpdate = async () => {
    const success = await updateHabit(id, editForm);
    if (success) {
      setShowEditModal(false);
      fetchCompletions();
    }
  };

  const handleDelete = async () => {
    const success = await deleteHabit(id);
    if (success) {
      navigate('/');
    }
  };

  const handleExport = () => {
    const habitCompletions = completions.filter(c => c.completed);
    const data = {
      habit: habit.title,
      category: habit.category,
      streak,
      completions: habitCompletions.map(c => ({
        date: c.date,
        completed: c.completed
      }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${habit.title}-export.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!habit) {
    return null;
  }

  return (
    <Container>
      <Button 
        variant="link" 
        className="text-decoration-none mb-4"
        onClick={() => navigate('/')}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Back to Dashboard
      </Button>

      <Row className="mb-4">
        <Col>
          <Card className="shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="display-4">{habit.icon || getCategoryIcon(habit.category)}</span>
                    <div>
                      <h1 className="fw-bold mb-2">{habit.title}</h1>
                      <div className="d-flex align-items-center gap-2">
                        <Badge 
                          bg="light" 
                          text="dark"
                          style={{ borderLeft: `4px solid ${getCategoryColor(habit.category)}` }}
                        >
                          {habit.category}
                        </Badge>
                        {habit.reminderTime && (
                          <Badge bg="info">
                            <i className="bi bi-bell me-1"></i>
                            {habit.reminderTime}
                          </Badge>
                        )}
                        <Badge bg="secondary">
                          Created: {format(parseISO(habit.createdAt), 'MMM d, yyyy')}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={() => setShowEditModal(true)}
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </Button>
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    <i className="bi bi-trash me-1"></i>
                    Delete
                  </Button>
                  <Button 
                    variant="outline-success" 
                    size="sm"
                    onClick={handleExport}
                  >
                    <i className="bi bi-download me-1"></i>
                    Export
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="fw-bold mb-3">Streak Stats</h5>
              <StreakCounter current={streak.current} longest={streak.longest} />
              <div className="mt-4">
                <h6 className="fw-bold mb-3">Summary</h6>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Total Completions:</span>
                  <span className="fw-bold">{completions.filter(c => c.completed).length}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Completion Rate:</span>
                  <span className="fw-bold">
                    {completions.length > 0 
                      ? Math.round((completions.filter(c => c.completed).length / completions.length) * 100)
                      : 0}%
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">First Completed:</span>
                  <span className="fw-bold">
                    {completions.length > 0 
                      ? format(parseISO(completions[completions.length - 1].date), 'MMM d, yyyy')
                      : 'Never'}
                  </span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <StreakMilestone currentStreak={streak.current} />
        </Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col>
          <HabitCalendar
            habits={[habit]}
            completions={completions}
            onDateClick={handleDateClick}
          />
        </Col>
      </Row>

      <Row className="g-4">
        <Col>
          <StreakCalendar habit={habit} completions={completions} />
        </Col>
      </Row>

      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Habit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Habit Title</Form.Label>
              <Form.Control
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                placeholder="Enter habit title"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Reminder Time (Optional)</Form.Label>
              <Form.Control
                type="time"
                value={editForm.reminderTime}
                onChange={(e) => setEditForm({ ...editForm, reminderTime: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Habit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete "{habit.title}"?</p>
          <p className="text-danger small">
            <i className="bi bi-exclamation-triangle me-1"></i>
            This action cannot be undone. All history for this habit will be permanently deleted.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete Permanently
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}