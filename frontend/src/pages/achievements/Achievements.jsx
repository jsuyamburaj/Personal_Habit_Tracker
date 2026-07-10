import { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import { useAchievements } from '../../context/AchievementContext';
import AchievementList from '../../components/achievements/AchievementList';
import MilestoneTracker from '../../components/achievements/MilestoneTracker';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { STREAK_MILESTONES } from '../../utils/constants';

export default function Achievements() {
  const { habits } = useHabits();
  const { achievements, loading } = useAchievements();
  const [bestStreak, setBestStreak] = useState(0);

  useEffect(() => {
    const longestStreak = Math.max(
      ...habits.map(h => h.streak?.longest || 0),
      0
    );
    setBestStreak(longestStreak);
  }, [habits]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container>
      <h1 className="fw-bold mb-4">Achievements</h1>

      <Row className="g-4 mb-4">
        <Col md={8}>
          <AchievementList achievements={achievements} />
        </Col>
        <Col md={4}>
          <Card className="shadow-sm bg-primary text-white">
            <Card.Body className="text-center">
              <i className="bi bi-stars fs-1 mb-3"></i>
              <h2 className="fw-bold mb-0">{achievements?.length || 0}</h2>
              <p className="mb-0">Achievements Unlocked</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={6}>
          <MilestoneTracker 
            currentStreak={bestStreak} 
            milestones={STREAK_MILESTONES}
          />
        </Col>
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="fw-bold mb-3">Stats</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Total Habits:</span>
                <span className="fw-bold">{habits.length}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Best Streak:</span>
                <span className="fw-bold">{bestStreak} days</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Completion Rate:</span>
                <span className="fw-bold">
                  {habits.length > 0 
                    ? Math.round((achievements?.length || 0) / 4 * 100) 
                    : 0}%
                </span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}