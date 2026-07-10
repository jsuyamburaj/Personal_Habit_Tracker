import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="bg-light dark:bg-gray-800 border-top mt-auto py-3">
      <Container className="text-center text-muted">
        <small>
          © {new Date().getFullYear()} Personal Habit Tracker. All rights reserved.
        </small>
      </Container>
    </footer>
  );
}