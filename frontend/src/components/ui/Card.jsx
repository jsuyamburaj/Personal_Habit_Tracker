import { Card as BsCard } from 'react-bootstrap';

export default function Card({ children, className = '', ...props }) {
  return (
    <BsCard className={`shadow-sm ${className}`} {...props}>
      <BsCard.Body>
        {children}
      </BsCard.Body>
    </BsCard>
  );
}