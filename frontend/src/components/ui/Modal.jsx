import { Modal as BsModal, Button } from 'react-bootstrap';

export default function Modal({
  show,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) {
  return (
    <BsModal show={show} onHide={onClose} size={size} centered>
      <BsModal.Header closeButton>
        <BsModal.Title>{title}</BsModal.Title>
      </BsModal.Header>
      <BsModal.Body>
        {children}
      </BsModal.Body>
      {footer && (
        <BsModal.Footer>
          {footer}
        </BsModal.Footer>
      )}
    </BsModal>
  );
}