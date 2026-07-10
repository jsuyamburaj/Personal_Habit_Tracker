import { ButtonGroup, ToggleButton } from 'react-bootstrap';

export default function HabitFilters({ filter, onFilterChange }) {
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'health', label: '🏋️ Health' },
    { value: 'study', label: '📚 Study' },
    { value: 'work', label: '💼 Work' },
    { value: 'selfcare', label: '🧘 Self-care' },
    { value: 'learning', label: '🧠 Learning' },
  ];

  return (
    <ButtonGroup className="flex-wrap mb-4">
      {filters.map((f) => (
        <ToggleButton
          key={f.value}
          id={`filter-${f.value}`}
          type="radio"
          variant={filter === f.value ? 'primary' : 'outline-secondary'}
          name="filter"
          value={f.value}
          checked={filter === f.value}
          onChange={(e) => onFilterChange(e.currentTarget.value)}
        >
          {f.label}
        </ToggleButton>
      ))}
    </ButtonGroup>
  );
}