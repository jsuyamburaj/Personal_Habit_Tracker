import { Row, Col } from 'react-bootstrap';
import CalendarDay from './CalendarDay';

export default function CalendarGrid({ days, completions, habits, onDateClick }) {
  return (
    <Row>
      {days.map((day, index) => (
        <Col key={index} xs={12} sm={6} md={4} lg={3} xl={2} className="mb-2">
          <CalendarDay
            date={day.date}
            completions={completions?.filter(c => c.date === day.dateStr) || []}
            habits={habits}
            isCurrentMonth={day.isCurrentMonth}
            isToday={day.isToday}
            onClick={() => onDateClick(day.date)}
          />
        </Col>
      ))}
    </Row>
  );
}