import { Card, Table, Badge } from 'react-bootstrap';
import { format, eachDayOfInterval, subDays } from 'date-fns';
import { getStreakColor } from '../../utils/streakUtils';

export default function StreakCalendar({ habit, completions }) {
  const last30Days = eachDayOfInterval({
    start: subDays(new Date(), 29),
    end: new Date()
  });

  const getCompletionStatus = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return completions?.some(c => c.date === dateStr && c.completed);
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">{habit?.title} - Last 30 Days</h6>
      </Card.Header>
      <Card.Body>
        <div className="streak-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '4px'
        }}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
            <div key={day} className="text-center text-muted small fw-bold">
              {day}
            </div>
          ))}
          
          {last30Days.map((date, index) => {
            const completed = getCompletionStatus(date);
            return (
              <div
                key={index}
                className="streak-day"
                style={{
                  aspectRatio: '1',
                  backgroundColor: completed ? getStreakColor(1) : '#F3F4F6',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                title={`${format(date, 'MMM d, yyyy')}: ${completed ? 'Completed' : 'Not completed'}`}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            );
          })}
        </div>

        <div className="mt-3 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center">
              <div style={{ width: '16px', height: '16px', backgroundColor: getStreakColor(1), borderRadius: '4px', marginRight: '8px' }} />
              <span className="small">Completed</span>
            </div>
            <div className="d-flex align-items-center">
              <div style={{ width: '16px', height: '16px', backgroundColor: '#F3F4F6', borderRadius: '4px', marginRight: '8px' }} />
              <span className="small">Missed</span>
            </div>
          </div>
          
          <Badge bg="info">
            {completions?.filter(c => c.completed).length || 0} / 30 days
          </Badge>
        </div>
      </Card.Body>
    </Card>
  );
}