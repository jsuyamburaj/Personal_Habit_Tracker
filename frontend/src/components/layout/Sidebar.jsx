import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  const navItems = [
    { path: '/', icon: 'bi-house-door', label: 'Dashboard' },
    { path: '/analytics', icon: 'bi-graph-up', label: 'Analytics' },
    { path: '/calendar', icon: 'bi-calendar-week', label: 'Calendar' },
    { path: '/achievements', icon: 'bi-trophy', label: 'Achievements' },
    { path: '/settings', icon: 'bi-gear', label: 'Settings' },
  ];

  return (
    <div className="bg-light dark:bg-gray-800 vh-100 p-3 border-end">
      <div className="mb-4 text-center">
        <h5 className="fw-bold">{user?.name}</h5>
        <p className="text-muted small">{user?.email}</p>
      </div>
      
      <Nav className="flex-column">
        {navItems.map((item) => (
          <Nav.Link
            key={item.path}
            as={Link}
            to={item.path}
            active={location.pathname === item.path}
            className="d-flex align-items-center gap-2 mb-2"
          >
            <i className={`bi ${item.icon}`}></i>
            <span>{item.label}</span>
          </Nav.Link>
        ))}
      </Nav>
    </div>
  );
}