import { useState } from 'react';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday } from 'date-fns';
import CalendarDay from './CalendarDay';
import MonthSelector from './MonthSelector';

export default function HabitCalendar({ habits, completions, onDateClick }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getCompletionsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return completions?.filter(c => c.date === dateStr) || [];
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <MonthSelector
          currentDate={currentDate}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
        />
      </Card.Header>
      <Card.Body>
        <Row className="mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <Col key={day} className="text-center fw-bold text-muted">
              {day}
            </Col>
          ))}
        </Row>
        
        <Row>
          {/* Add empty cells for days before month starts */}
          {Array(monthStart.getDay()).fill(null).map((_, index) => (
            <Col key={`empty-${index}`} className="calendar-day empty"></Col>
          ))}
          
          {daysInMonth.map(day => (
            <Col key={day.toString()} xs={12} sm={6} md={4} lg={3} xl={2} className="mb-2">
              <CalendarDay
                date={day}
                completions={getCompletionsForDate(day)}
                habits={habits}
                isCurrentMonth={isSameMonth(day, currentDate)}
                isToday={isToday(day)}
                onClick={() => onDateClick(day)}
              />
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
}