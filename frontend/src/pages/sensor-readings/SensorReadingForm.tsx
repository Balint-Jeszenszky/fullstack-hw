import { Button, Form, FormGroup, Modal } from "react-bootstrap";
import type { SensorReading } from "../../types/sensorReading";
import { useState } from "react";

interface SensorReadingFormProps {
  show: boolean;
  onCancel: () => void;
  onSave: (reading: Omit<SensorReading, 'sensorId'>) => void
}

export const SensorReadingForm: React.FC<SensorReadingFormProps> = ({
  show,
  onCancel,
  onSave,
}) => {
  const [sensorValue, setSensorValue] = useState<string>('');
  const [timestamp, setTimestamp] = useState<string>(new Date().toLocaleString());

  const save = () => {
    onSave({
      value: parseFloat(sensorValue),
      timestamp: new Date(timestamp),
    });
  }

  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Sensor Reading</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormGroup>
          <Form.Label>
            Value
          </Form.Label>
          <Form.Control
            type="number"
            inputMode="decimal"
            value={sensorValue}
            onChange={(e) => setSensorValue(e.target.value)}
            required
          />
        </FormGroup>
        <FormGroup>
          <Form.Label>
            Timestamp
          </Form.Label>
          <Form.Control
            type="datetime-local"
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            required
          />
        </FormGroup>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={save}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SensorReadingForm;
