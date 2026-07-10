import { Form } from 'react-bootstrap';
import { useTheme } from '../../context/ThemeContext';

export default function AppearanceSettings() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <>
      <h5 className="fw-bold mb-4">Appearance Settings</h5>
      
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Theme</Form.Label>
          <div>
            <Form.Check
              type="radio"
              id="light-theme"
              label={
                <div className="d-flex align-items-center">
                  <i className="bi bi-sun me-2"></i>
                  Light Mode
                </div>
              }
              name="theme"
              checked={!darkMode}
              onChange={toggleDarkMode}
              inline
            />
            <Form.Check
              type="radio"
              id="dark-theme"
              label={
                <div className="d-flex align-items-center">
                  <i className="bi bi-moon me-2"></i>
                  Dark Mode
                </div>
              }
              name="theme"
              checked={darkMode}
              onChange={toggleDarkMode}
              inline
            />
          </div>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Color Scheme</Form.Label>
          <div className="d-flex gap-2">
            <div 
              className="color-option" 
              style={{ 
                width: '40px', 
                height: '40px', 
                backgroundColor: '#3B82F6',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            />
            <div 
              className="color-option" 
              style={{ 
                width: '40px', 
                height: '40px', 
                backgroundColor: '#10B981',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            />
            <div 
              className="color-option" 
              style={{ 
                width: '40px', 
                height: '40px', 
                backgroundColor: '#8B5CF6',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            />
          </div>
        </Form.Group>
      </Form>
    </>
  );
}