import { useState } from 'react';
import { Row, Col, Card, Badge, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { useAchievements } from '../../context/AchievementContext';
import { STREAK_MILESTONES } from '../../utils/constants';

export default function BadgeGallery() {
  const { achievements } = useAchievements();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const badges = STREAK_MILESTONES.map(milestone => ({
    ...milestone,
    earned: achievements?.some(a => a.milestone === milestone.days) || false,
    earnedDate: achievements?.find(a => a.milestone === milestone.days)?.achievedAt
  }));

  const filteredBadges = selectedCategory === 'all' 
    ? badges 
    : badges.filter(b => b.earned === (selectedCategory === 'earned'));

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h6 className="mb-0 fw-bold">Badge Gallery</h6>
        <div>
            <Badge 
              bg={selectedCategory === 'all' ? 'primary' : 'light'}
              text={selectedCategory === 'all' ? 'white' : 'dark'}
              style={{ cursor: 'pointer', marginRight: '5px' }}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </Badge>
            <Badge 
              bg={selectedCategory === 'earned' ? 'success' : 'light'}
              text={selectedCategory === 'earned' ? 'white' : 'dark'}
              style={{ cursor: 'pointer', marginRight: '5px' }}
              onClick={() => setSelectedCategory('earned')}
            >
              Earned
            </Badge>
            <Badge 
              bg={selectedCategory === 'locked' ? 'secondary' : 'light'}
              text={selectedCategory === 'locked' ? 'white' : 'dark'}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedCategory('locked')}
            >
              Locked
            </Badge>
        </div>
      </Card.Header>
      <Card.Body>
        <Row xs={2} md={3} lg={4} className="g-4">
          {filteredBadges.map((badge, index) => (
            <Col key={index}>
              <OverlayTrigger
                placement="top"
                overlay={
                  <Tooltip>
                    <div className="text-center">
                      <strong>{badge.name}</strong>
                      <p className="mb-0 small">{badge.days} day streak</p>
                      {badge.earned && badge.earnedDate && (
                        <p className="mb-0 small">
                          Earned: {new Date(badge.earnedDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </Tooltip>
                }
              >
                <Card 
                  className={`text-center h-100 ${badge.earned ? 'border-success' : 'opacity-50'}`}
                  style={{ cursor: 'pointer' }}
                >
                  <Card.Body>
                    <div 
                      className="display-1 mb-3"
                      style={{ 
                        filter: badge.earned ? 'none' : 'grayscale(100%)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {badge.icon}
                    </div>
                    <Card.Title className="h6">{badge.name}</Card.Title>
                    <Badge bg={badge.earned ? 'success' : 'secondary'}>
                      {badge.earned ? 'Earned' : `${badge.days} days`}
                    </Badge>
                  </Card.Body>
                </Card>
              </OverlayTrigger>
            </Col>
          ))}
        </Row>

        {filteredBadges.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-trophy fs-1 text-muted"></i>
            <p className="text-muted mt-3">No badges to display</p>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}