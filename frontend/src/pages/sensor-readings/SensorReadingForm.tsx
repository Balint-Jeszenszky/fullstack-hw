import { Button, Form, FormGroup, Modal } from "react-bootstrap";
import type { SensorReading } from "../../types/sensorReading";
import { useState } from "react";

interface SensorReadingFormProps {
  onCancel: () => void;
  onSave: (reading: Omit<SensorReading, 'sensorId'>) => void;
}

export const SensorReadingForm: React.FC<SensorReadingFormProps> = ({
  onCancel,
  onSave,
}) => {
  const [sensorValue, setSensorValue] = useState<string>('');
  const [timestamp, setTimestamp] = useState<string>(new Date().toLocaleString());

  const save = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsedValue = Number(sensorValue);
    if (Number.isNaN(parsedValue)) {
      return;
    }

    onSave({
      value: parsedValue,
      timestamp: new Date(timestamp),
    });
  };

  return (
    <Modal show onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Sensor Reading</Modal.Title>
      </Modal.Header>
      <Form onSubmit={save}>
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
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default SensorReadingForm;
