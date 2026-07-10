import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <BsNavbar bg={darkMode ? 'dark' : 'light'} variant={darkMode ? 'dark' : 'light'} expand="lg" className="border-bottom">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <i className="bi bi-check2-circle me-2" style={{ color: '#3B82F6' }}></i>
          <span className="fw-bold">Habit Tracker</span>
        </BsNavbar.Brand>
        
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        
        <BsNavbar.Collapse id="basic-navbar-nav">
          {user && (
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                <i className="bi bi-house-door me-1"></i>Dashboard
              </Nav.Link>
              <Nav.Link as={Link} to="/analytics">
                <i className="bi bi-graph-up me-1"></i>Analytics
              </Nav.Link>
              <Nav.Link as={Link} to="/calendar">
                <i className="bi bi-calendar-week me-1"></i>Calendar
              </Nav.Link>
              <Nav.Link as={Link} to="/achievements">
                <i className="bi bi-trophy me-1"></i>Achievements
              </Nav.Link>
              <Nav.Link as={Link} to="/settings">
                <i className="bi bi-gear me-1"></i>Settings
              </Nav.Link>
            </Nav>
          )}
          
          <div className="d-flex align-items-center">
            <Button
              variant={darkMode ? 'outline-light' : 'outline-secondary'}
              size="sm"
              onClick={toggleDarkMode}
              className="me-2"
            >
              <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'}`}></i>
            </Button>
            
            {user ? (
              <div className="d-flex align-items-center">
                <span className="me-2 text-muted">
                  <i className="bi bi-person-circle me-1"></i>
                  {user.name}
                </span>
                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right"></i>
                </Button>
              </div>
            ) : (
              <div>
                <Button as={Link} to="/login" variant="primary" size="sm" className="me-2">
                  Login
                </Button>
                <Button as={Link} to="/signup" variant="success" size="sm">
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}