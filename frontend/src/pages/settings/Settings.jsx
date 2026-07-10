import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useHabits } from '../../context/HabitContext';
import ProfileSettings from './ProfileSettings';
import NotificationSettings from './NotificationSettings';
import AppearanceSettings from './AppearanceSettings';
import DataManagement from './DataManagement';
import CategoryPreferences from './CategoryPreferences';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const { user } = useAuth();

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'bi-person' },
    { id: 'appearance', label: 'Appearance', icon: 'bi-palette' },
    { id: 'notifications', label: 'Notifications', icon: 'bi-bell' },
    { id: 'categories', label: 'Categories', icon: 'bi-tags' },
    { id: 'data', label: 'Data Management', icon: 'bi-database' },
  ];

  return (
    <Container>
      <h1 className="fw-bold mb-4">Settings</h1>

      <Row>
        <Col md={3}>
          <Card className="shadow-sm">
            <Card.Body>
              <div className="text-center mb-4">
                <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-block">
                  <i className="bi bi-person-circle fs-1 text-primary"></i>
                </div>
                <h5 className="mt-2 mb-0">{user?.name}</h5>
                <p className="text-muted small">{user?.email}</p>
              </div>
              
              <div className="nav flex-column nav-pills">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    className={`nav-link text-start ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <i className={`bi ${tab.icon} me-2`}></i>
                    {tab.label}
                  </button>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={9}>
          <Card className="shadow-sm">
            <Card.Body>
              {activeTab === 'profile' && <ProfileSettings />}
              {activeTab === 'appearance' && <AppearanceSettings />}
              {activeTab === 'notifications' && <NotificationSettings />}
              {activeTab === 'categories' && <CategoryPreferences />}
              {activeTab === 'data' && <DataManagement />}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}