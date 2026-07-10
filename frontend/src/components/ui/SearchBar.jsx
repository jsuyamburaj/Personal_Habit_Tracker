import { Form, InputGroup } from 'react-bootstrap';

export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <InputGroup>
      <InputGroup.Text>
        <i className="bi bi-search"></i>
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <InputGroup.Text 
          style={{ cursor: 'pointer' }}
          onClick={() => onChange('')}
        >
          <i className="bi bi-x"></i>
        </InputGroup.Text>
      )}
    </InputGroup>
  );
}