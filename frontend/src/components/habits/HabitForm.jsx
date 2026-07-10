import { useState } from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import { useHabits } from '../../context/HabitContext';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { HABIT_CATEGORIES } from '../../utils/constants';

export default function HabitForm({ show, onClose, habitToEdit }) {
  const { addHabit, updateHabit } = useHabits();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: habitToEdit?.title || '',
    category: habitToEdit?.category || 'health',
    reminderTime: habitToEdit?.reminderTime || '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let success;
    if (habitToEdit) {
      success = await updateHabit(habitToEdit._id, formData);
    } else {
      success = await addHabit(formData);
    }

    setLoading(false);
    if (success) {
      onClose();
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Modal
      show={show}
      onClose={onClose}
      title={habitToEdit ? 'Edit Habit' : 'Create New Habit'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            form="habitForm"
            variant="primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                {habitToEdit ? 'Updating...' : 'Creating...'}
              </>
            ) : (
              habitToEdit ? 'Update Habit' : 'Create Habit'
            )}
          </Button>
        </>
      }
    >
      <Form id="habitForm" onSubmit={handleSubmit}>
        <Input
          label="Habit Title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="e.g., Morning Meditation"
        />

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Row>
            {HABIT_CATEGORIES.map((category) => (
              <Col xs={6} key={category.id} className="mb-2">
                <Form.Check
                  type="radio"
                  id={`category-${category.id}`}
                  name="category"
                  value={category.id}
                  label={`${category.icon} ${category.name}`}
                  checked={formData.category === category.id}
                  onChange={handleChange}
                />
              </Col>
            ))}
          </Row>
        </Form.Group>

        <Input
          label="Reminder Time (Optional)"
          type="time"
          name="reminderTime"
          value={formData.reminderTime}
          onChange={handleChange}
        />
        
        <p className="text-muted small mt-3">
          <i className="bi bi-info-circle me-1"></i>
          You can set a daily reminder for this habit
        </p>
      </Form>
    </Modal>
  );
}