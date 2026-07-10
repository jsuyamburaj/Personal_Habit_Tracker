import { Card, ProgressBar } from 'react-bootstrap';

export default function AchievementProgress({ achievements }) {
  const categories = {
    streak: { label: 'Streak Achievements', icon: '🔥', color: 'warning' },
    completion: { label: 'Completion Achievements', icon: '✅', color: 'success' },
    category: { label: 'Category Mastery', icon: '🏆', color: 'primary' }
  };

  const groupedAchievements = achievements?.reduce((acc, achievement) => {
    if (!acc[achievement.type]) {
      acc[achievement.type] = [];
    }
    acc[achievement.type].push(achievement);
    return acc;
  }, {});

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <h6 className="mb-0 fw-bold">Achievement Progress</h6>
      </Card.Header>
      <Card.Body>
        {Object.entries(categories).map(([type, { label, icon, color }]) => {
          const typeAchievements = groupedAchievements?.[type] || [];
          const totalPossible = type === 'streak' ? 4 : type === 'category' ? 5 : 3;
          const earnedCount = typeAchievements.length;

          return (
            <div key={type} className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span>
                  <i className={`bi bi-${icon} me-2 text-${color}`}></i>
                  {label}
                </span>
                <span className="fw-bold">{earnedCount}/{totalPossible}</span>
              </div>
              <ProgressBar 
                now={(earnedCount / totalPossible) * 100} 
                variant={color}
                style={{ height: '8px' }}
              />
            </div>
          );
        })}
      </Card.Body>
    </Card>
  );
}