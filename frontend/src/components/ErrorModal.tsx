import { Button, Modal } from "react-bootstrap";

export interface ErrorModalProps {
  show: boolean;
  title?: string;
  message?: string;
  code?: string;
  closeText?: string;
  onClose?: () => void;
}

export const ErrorModal: React.FC<ErrorModalProps> = ({
  show,
  title = 'Something went wrong',
  message = 'Unknown error',
  code,
  closeText = 'Ok',
  onClose,
}) => {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-1">{message}</p>
        {code && <small className="text-muted">Error code: {code}</small>}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={onClose}>
          {closeText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
