import { useState } from 'react';
import { Container, Row, Col, Card, Modal } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import HabitCalendar from '../../components/calendar/HabitCalendar';
import HabitLegend from './HabitLegend';
import DayDetails from './DayDetails';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { format } from 'date-fns';

export default function CalendarView() {
  const { habits, loading, toggleCompletion } = useHabits();
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setShowDetails(true);
  };

  const handleToggleHabit = async (habitId) => {
    if (selectedDate) {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      await toggleCompletion(habitId, dateStr);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container>
      <h1 className="fw-bold mb-4">Calendar View</h1>

      <Row className="g-4">
        <Col lg={9}>
          <HabitCalendar
            habits={habits}
            completions={[]} // Fetch completions or pass from context
            onDateClick={handleDateClick}
          />
        </Col>
        <Col lg={3}>
          <HabitLegend habits={habits} />
        </Col>
      </Row>

      <Modal show={showDetails} onHide={() => setShowDetails(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedDate && format(selectedDate, 'MMMM d, yyyy')}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedDate && (
            <DayDetails
              date={selectedDate}
              habits={habits}
              onToggleHabit={handleToggleHabit}
            />
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
}