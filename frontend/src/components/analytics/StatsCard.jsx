import { Card } from 'react-bootstrap';

export default function StatsCard({ title, value, icon, color, trend }) {
  return (
    <Card className={`border-${color} shadow-sm h-100`}>
      <Card.Body>
        <div className="d-flex align-items-center mb-3">
          <div className={`bg-${color} bg-opacity-10 p-3 rounded-circle me-3`}>
            <i className={`bi ${icon} fs-4 text-${color}`}></i>
          </div>
          <div>
            <h6 className="text-muted mb-1">{title}</h6>
            <h3 className="fw-bold mb-0">{value}</h3>
          </div>
        </div>
        {trend && (
          <div className={`text-${trend > 0 ? 'success' : 'danger'} small`}>
            <i className={`bi bi-arrow-${trend > 0 ? 'up' : 'down'} me-1`}></i>
            {Math.abs(trend)}% from last month
          </div>
        )}
      </Card.Body>
    </Card>
  );
}