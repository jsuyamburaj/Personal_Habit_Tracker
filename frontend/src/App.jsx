import { Routes, Route, Navigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { HabitProvider } from './context/HabitContext';
import { AchievementProvider } from './context/AchievementContext';
import PrivateRoute from './components/layout/PrivateRoute';
import Navbar from './components/layout/Navbar';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/dashboard/Dashboard';
import Analytics from './pages/analytics/Analytics';
import CalendarView from './pages/calendar-view/CalendarView';
import Achievements from './pages/achievements/Achievements';
import Settings from './pages/settings/Settings';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HabitProvider>
          <AchievementProvider>
            <div className="d-flex flex-column min-vh-100">
              <Navbar />
              <Container className="flex-grow-1 py-4">
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                  <Route path="/analytics" element={<PrivateRoute><Analytics /></PrivateRoute>} />
                  <Route path="/calendar" element={<PrivateRoute><CalendarView /></PrivateRoute>} />
                  <Route path="/achievements" element={<PrivateRoute><Achievements /></PrivateRoute>} />
                  <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </Container>
              <Toaster position="top-right" />
            </div>
          </AchievementProvider>
        </HabitProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;