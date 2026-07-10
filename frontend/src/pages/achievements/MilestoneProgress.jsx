import { Card, ProgressBar, ListGroup } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { STREAK_MILESTONES } from '../../utils/constants';

export default function MilestoneProgress() {
  const { habits } = useHabits();
  
  const calculateProgress = (milestoneDays) => {
    const habitsWithStreak = habits.filter(h => h.streak?.current >= milestoneDays);
    return habits.length > 0 ? (habitsWithStreak.length / habits.length) * 100 : 0;
  };

  const getNextMilestone = (currentStreak) => {
    return STREAK_MILESTONES.find(m => m.days > currentStreak) || STREAK_MILESTONES[STREAK_MILESTONES.length - 1];
  };

  const overallProgress = habits.reduce((acc, habit) => {
    const nextMilestone = getNextMilestone(habit.streak?.current || 0);
    return acc + ((habit.streak?.current || 0) / nextMilestone.days) * 100;
  }, 0) / (habits.length || 1);

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">Milestone Progress</h6>
      </Card.Header>
      <Card.Body>
        <div className="mb-4">
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Overall Progress</span>
            <span className="fw-bold">{Math.round(overallProgress)}%</span>
          </div>
          <ProgressBar 
            now={overallProgress} 
            variant="success" 
            style={{ height: '10px' }}
          />
        </div>

        <ListGroup variant="flush">
          {STREAK_MILESTONES.map((milestone, index) => {
            const progress = calculateProgress(milestone.days);
            return (
              <ListGroup.Item key={index} className="px-0">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <span className="me-2">{milestone.icon}</span>
                    <span className="fw-medium">{milestone.name}</span>
                    <small className="text-muted ms-2">({milestone.days} days)</small>
                  </div>
                  <span className="fw-bold">{Math.round(progress)}%</span>
                </div>
                <ProgressBar 
                  now={progress} 
                  variant={progress === 100 ? 'success' : 'info'}
                  style={{ height: '6px' }}
                />
              </ListGroup.Item>
            );
          })}
        </ListGroup>

        <div className="mt-4 p-3 bg-light rounded">
          <h6 className="fw-bold mb-3">Tips to Reach Milestones</h6>
          <ul className="list-unstyled mb-0">
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              Complete habits daily to maintain streaks
            </li>
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              Set reminders for your habits
            </li>
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              Track your progress in the calendar
            </li>
            <li>
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              Celebrate when you reach new milestones!
            </li>
          </ul>
        </div>
      </Card.Body>
    </Card>
  );
}