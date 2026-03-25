import Button from './Button';

export default function Modal({ open, title, description, onConfirm, onClose }) {
  if (!open) return null;
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{title}</h3>
        <p className="muted-text">{description}</p>
        <div className="actions">
          <Button variant="danger" onClick={onConfirm}>Delete</Button>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
        </div>
      </div>
    </div>
  );
}
