import { useState } from 'react';
import { Row, Col, ButtonGroup, ToggleButton } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import HabitCard from '../../components/habits/HabitCard';
import HabitForm from '../../components/habits/HabitForm';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import TodayOverview from './TodayOverview';
import QuickActions from './QuickActions';

export default function Dashboard() {
  const { habits, loading } = useHabits();
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [filter, setFilter] = useState('all');

  const filters = [
    { value: 'all', label: 'All' },
    { value: 'health', label: '🏋️ Health' },
    { value: 'study', label: '📚 Study' },
    { value: 'work', label: '💼 Work' },
    { value: 'selfcare', label: '🧘 Self-care' },
    { value: 'learning', label: '🧠 Learning' },
  ];

  const filteredHabits = habits.filter(habit => {
    if (filter === 'all') return true;
    return habit.category === filter;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <Row className="mb-4 align-items-center">
        <Col>
          <h1 className="fw-bold">My Habits</h1>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => setShowHabitForm(true)}>
            <i className="bi bi-plus-circle me-2"></i>
            Add New Habit
          </Button>
        </Col>
      </Row>

      <TodayOverview />
      <QuickActions />

      <Row className="mb-4">
        <Col>
          <ButtonGroup className="flex-wrap">
            {filters.map((f) => (
              <ToggleButton
                key={f.value}
                id={`filter-${f.value}`}
                type="radio"
                variant={filter === f.value ? 'primary' : 'outline-secondary'}
                name="filter"
                value={f.value}
                checked={filter === f.value}
                onChange={(e) => setFilter(e.currentTarget.value)}
              >
                {f.label}
              </ToggleButton>
            ))}
          </ButtonGroup>
        </Col>
      </Row>

      {filteredHabits.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-emoji-frown fs-1 text-muted"></i>
          <p className="text-muted mt-3">
            No habits found. Start by adding a new habit!
          </p>
        </div>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {filteredHabits.map(habit => (
            <Col key={habit._id}>
              <HabitCard habit={habit} />
            </Col>
          ))}
        </Row>
      )}

      <HabitForm 
        show={showHabitForm} 
        onClose={() => setShowHabitForm(false)} 
      />
    </>
  );
}