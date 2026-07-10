import { useState } from 'react';
import { Form, Button, Alert, Switch } from 'react-bootstrap';

export default function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    dailyReminders: true,
    reminderTime: '09:00',
    streakAlerts: true,
    milestoneCelebrations: true,
    weeklyReport: true
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('notificationSettings', JSON.stringify(settings));
    setMessage('Notification settings saved successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <>
      <h5 className="fw-bold mb-4">Notification Settings</h5>
      
      {message && (
        <Alert variant="success" className="mb-4">
          {message}
        </Alert>
      )}
      
      <Form onSubmit={handleSubmit}>
        <h6 className="mb-3">General Notifications</h6>
        
        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            id="emailNotifications"
            name="emailNotifications"
            label="Email Notifications"
            checked={settings.emailNotifications}
            onChange={handleChange}
          />
          <Form.Text className="text-muted">
            Receive daily summaries and reminders via email
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            id="pushNotifications"
            name="pushNotifications"
            label="Push Notifications"
            checked={settings.pushNotifications}
            onChange={handleChange}
          />
          <Form.Text className="text-muted">
            Get browser notifications for reminders
          </Form.Text>
        </Form.Group>

        <h6 className="mb-3 mt-4">Reminders</h6>

        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            id="dailyReminders"
            name="dailyReminders"
            label="Daily Reminders"
            checked={settings.dailyReminders}
            onChange={handleChange}
          />
        </Form.Group>

        {settings.dailyReminders && (
          <Form.Group className="mb-3">
            <Form.Label>Reminder Time</Form.Label>
            <Form.Control
              type="time"
              name="reminderTime"
              value={settings.reminderTime}
              onChange={handleChange}
            />
          </Form.Group>
        )}

        <h6 className="mb-3 mt-4">Streak Notifications</h6>

        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            id="streakAlerts"
            name="streakAlerts"
            label="Streak Alerts"
            checked={settings.streakAlerts}
            onChange={handleChange}
          />
          <Form.Text className="text-muted">
            Get notified when you're about to lose a streak
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            id="milestoneCelebrations"
            name="milestoneCelebrations"
            label="Milestone Celebrations"
            checked={settings.milestoneCelebrations}
            onChange={handleChange}
          />
          <Form.Text className="text-muted">
            Celebrate when you reach streak milestones
          </Form.Text>
        </Form.Group>

        <h6 className="mb-3 mt-4">Reports</h6>

        <Form.Group className="mb-4">
          <Form.Check
            type="switch"
            id="weeklyReport"
            name="weeklyReport"
            label="Weekly Progress Report"
            checked={settings.weeklyReport}
            onChange={handleChange}
          />
          <Form.Text className="text-muted">
            Receive a weekly summary of your progress
          </Form.Text>
        </Form.Group>

        <Button type="submit" variant="primary">
          Save Notification Settings
        </Button>
      </Form>
    </>
  );
}