import { ButtonGroup, ToggleButton } from 'react-bootstrap';

export default function TimeframeSelector({ timeframe, onChange }) {
  const timeframes = [
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
    { value: 'quarter', label: 'Quarter' },
    { value: 'year', label: 'Year' },
    { value: 'all', label: 'All Time' }
  ];

  return (
    <ButtonGroup className="mb-4">
      {timeframes.map((tf) => (
        <ToggleButton
          key={tf.value}
          id={`timeframe-${tf.value}`}
          type="radio"
          variant={timeframe === tf.value ? 'primary' : 'outline-secondary'}
          name="timeframe"
          value={tf.value}
          checked={timeframe === tf.value}
          onChange={(e) => onChange(e.currentTarget.value)}
        >
          {tf.label}
        </ToggleButton>
      ))}
    </ButtonGroup>
  );
}